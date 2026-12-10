import { Inject, Injectable } from '@nestjs/common';
import { Kysely } from 'kysely';
import { DATABASE_CONNECTION } from '../../database/database.provider';
import { Database } from '../../database/database.types';
import { CreateStudentInput } from './dto/create-student.input';

@Injectable()
export class StudentRepository {
    constructor(
        @Inject(DATABASE_CONNECTION)
        private readonly db: Kysely<Database>,
    ) { }

    async findAll() {
        return await this.db
            .selectFrom('students')
            .selectAll()
            .execute();
    }

    async findById(id: number) {
        return (await this.db
            .selectFrom('students')
            .selectAll()
            .where('id', '=', id)
            .executeTakeFirst()) ?? null;
    }

    async create(data: CreateStudentInput) {

        const query = this.db
            .insertInto('students')
            .values({
                name: data.name,
                email: data.email,
                age: data.age,
            })
            .returningAll();


        const result = await query.executeTakeFirstOrThrow();

        return result;
    }
}
