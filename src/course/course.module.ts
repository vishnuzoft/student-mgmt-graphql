import { Module } from '@nestjs/common';
import { CourseRepository } from './course.repository';
import { CourseResolver } from './course.resolver';
import { CourseService } from './course.service';

@Module({
    providers: [CourseResolver, CourseService, CourseRepository],
    exports: [CourseService],
})
export class CourseModule { }
