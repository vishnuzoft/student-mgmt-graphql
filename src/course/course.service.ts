import { Injectable } from '@nestjs/common';
import { CourseRepository } from './course.repository';
import { CreateCourseInput } from './dto/create-course.input';

@Injectable()
export class CourseService {
    constructor(
        private readonly courseRepository: CourseRepository,
    ) { }

    async getAllCourses() {
        return await this.courseRepository.findAll();
    }

    async getCourseById(id: number) {
        return await this.courseRepository.findById(id);
    }

    async createCourse(input: CreateCourseInput) {
        return await this.courseRepository.create(input);
    }

    async getCoursesByStudentId(studentId: number) {
        return await this.courseRepository.findByStudentId(studentId);
    }
}
