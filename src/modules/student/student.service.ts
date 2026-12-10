import { Injectable } from '@nestjs/common';
import { CreateStudentInput } from './dto/create-student.input';
import { StudentRepository } from './student.repository';

@Injectable()
export class StudentService {
    constructor(
        private readonly studentRepository: StudentRepository,
    ) { }

    async getAllStudents() {
        return await this.studentRepository.findAll();
    }

    async getStudentById(id: number) {
        return await this.studentRepository.findById(id);
    }

    async createStudent(input: CreateStudentInput) {
        return await this.studentRepository.create(input);
    }
}
