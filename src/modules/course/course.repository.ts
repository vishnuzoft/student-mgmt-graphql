import { Inject, Injectable } from '@nestjs/common';
import { Kysely } from 'kysely';
import { DATABASE_CONNECTION } from '../../database/database.provider';
import { Database } from '../../database/database.types';
import { CreateCourseInput } from './dto/create-course.input';

@Injectable()
export class CourseRepository {
    constructor(
        @Inject(DATABASE_CONNECTION)
        private readonly db: Kysely<Database>,
    ) { }

    async findAll() {
        return await this.db
            .selectFrom('courses')
            .selectAll()
            .execute();
    }

    async findById(id: number) {
        return (await this.db
            .selectFrom('courses')
            .selectAll()
            .where('id', '=', id)
            .executeTakeFirst()) ?? null;
    }

    async create(data: CreateCourseInput) {
        return await this.db
            .insertInto('courses')
            .values({
                name: data.name,
                fee: data.fee,
            })
            .returningAll()
            .executeTakeFirstOrThrow();
    }

    async findByStudentId(studentId: number) {
        return await this.db
            .selectFrom('enrollments')
            .innerJoin('courses', 'courses.id', 'enrollments.course_id')
            .select([
                'courses.id',
                'courses.name',
                'courses.fee',
                'enrollments.status',
                'enrollments.enrolled_at',
            ])
            .where('enrollments.student_id', '=', studentId)
            .execute();
    }
}
