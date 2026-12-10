import { ParseIntPipe } from '@nestjs/common';
import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CreateStudentInput } from './dto/create-student.input';
import { Student } from './model/student.model';
import { StudentService } from './student.service';

@Resolver(() => Student)
export class StudentResolver {
    constructor(
        private readonly studentService: StudentService,
    ) { }

    @Query(() => [Student], { name: 'students' })
    async getStudents(): Promise<Student[]> {
        return this.studentService.getAllStudents();
    }

    @Query(() => Student, { name: 'student', nullable: true })
    async getStudentById(
        @Args('id', { type: () => ID }, ParseIntPipe) id: number,
    ): Promise<Student | null> {
        return this.studentService.getStudentById(id);
    }

    @Mutation(() => Student, { name: 'createStudent' })
    async createStudent(
        @Args('input') input: CreateStudentInput,
    ): Promise<Student> {
        return this.studentService.createStudent(input);
    }

    // Example @ResolveField (commented out because `courses` is already loaded via jsonArrayFrom):
    // Import `Parent, ResolveField` from '@nestjs/graphql' and `StudentCourse` from './model/student.model'.
    //
    // @ResolveField(() => [StudentCourse], { name: 'courses', nullable: true })
    // async getCourses(@Parent() student: Student): Promise<StudentCourse[]> {
    //     return this.studentService.getCoursesByStudentId(student.id);
    // }
}
