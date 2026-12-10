import { ParseIntPipe } from '@nestjs/common';
import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CourseService } from './course.service';
import { CreateCourseInput } from './dto/create-course.input';
import { Course } from './model/course.model';

@Resolver(() => Course)
export class CourseResolver {
    constructor(
        private readonly courseService: CourseService,
    ) { }

    @Query(() => [Course], { name: 'courses' })
    async getCourses(): Promise<Course[]> {
        return this.courseService.getAllCourses();
    }

    @Query(() => Course, { name: 'course', nullable: true })
    async getCourseById(
        @Args('id', { type: () => ID }, ParseIntPipe) id: number,
    ): Promise<Course | null> {
        return this.courseService.getCourseById(id);
    }

    @Mutation(() => Course, { name: 'createCourse' })
    async createCourse(
        @Args('input') input: CreateCourseInput,
    ): Promise<Course> {
        return this.courseService.createCourse(input);
    }
}
