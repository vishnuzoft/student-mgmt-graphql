import { promises as fsp } from 'node:fs';
import * as path from 'node:path';
import { FileMigrationProvider, Migrator } from 'kysely/migration';
import pg from 'pg';
import { createKyselyInstance, getDatabaseConfig } from './database.connection.js';

const { Client } = pg;

/**
 * Step 1: Ensure target database exists before running migrations.
 * Connects to the default 'postgres' database and executes CREATE DATABASE if missing.
 */
async function ensureDatabaseExists() {
    const config = getDatabaseConfig();

    const adminClient = new Client({
        host: config.host,
        port: config.port,
        user: config.user,
        password: config.password,
        database: 'postgres', // Connect to default postgres DB first
    });

    try {
        await adminClient.connect();
        const checkRes = await adminClient.query(
            'SELECT 1 FROM pg_database WHERE datname = $1',
            [config.database],
        );

        if (checkRes.rowCount === 0) {
            console.log(`[Auto-Setup] Database "${config.database}" not found. Creating it now...`);
            await adminClient.query(`CREATE DATABASE "${config.database}"`);
            console.log(`[Auto-Setup] Database "${config.database}" created successfully!`);
        } else {
            console.log(`[Auto-Setup] Database "${config.database}" already exists.`);
        }
    } catch (error) {
        console.error('[Auto-Setup] Failed to verify/create database:', error);
        throw error;
    } finally {
        await adminClient.end();
    }
}

/**
 * Step 2: Run Kysely migrations using the shared Kysely connection instance
 */
async function runMigrations() {
    await ensureDatabaseExists();

    // Uses the centralized, single database pool
    const db = createKyselyInstance();

    // In CommonJS, __dirname is built-in (no import.meta.url needed)
    const migrator = new Migrator({
        db,
        provider: new FileMigrationProvider({
            fs: fsp,
            path,
            migrationFolder: path.join(__dirname, 'migrations'),
        }),
    });

    const action = process.argv[2];

    try {
        let results;
        let error;

        if (action === 'down') {
            console.log('🔄 Rolling back the last migration...');
            const res = await migrator.migrateDown();
            results = res.results;
            error = res.error;

            if (!results || results.length === 0) {
                console.log('ℹ️  No migrations left to rollback.');
            } else {
                results.forEach((it) => {
                    if (it.status === 'Success') {
                        console.log(`↩️  [Rollback] Reverted migration: "${it.migrationName}"`);
                    } else if (it.status === 'Error') {
                        console.error(`❌ [Rollback Failed] Could not revert: "${it.migrationName}"`);
                    }
                });
                console.log('✨ Rollback completed successfully!');
            }
        } else {
            console.log('🚀 Migrating database to latest version...');
            const res = await migrator.migrateToLatest();
            results = res.results;
            error = res.error;

            if (!results || results.length === 0) {
                console.log('✨ Database is already up to date. No new migrations to apply.');
            } else {
                results.forEach((it) => {
                    if (it.status === 'Success') {
                        console.log(`✅ [Applied] Successfully migrated: "${it.migrationName}"`);
                    } else if (it.status === 'Error') {
                        console.error(`❌ [Migration Failed] Error in: "${it.migrationName}"`);
                    }
                });
                console.log('🎉 All pending migrations applied successfully!');
            }
        }

        if (error) {
            console.error('Migration error details:', error);
            process.exit(1);
        }
    } finally {
        await db.destroy();
    }
}

runMigrations().catch((err) => {
    console.error('Fatal error during migration:', err);
    process.exit(1);
});