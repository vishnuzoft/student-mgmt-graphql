import { Module } from '@nestjs/common';
import { CourseModule } from '../course/course.module';
import { StudentRepository } from './student.repository';
import { StudentResolver } from './student.resolver';
import { StudentService } from './student.service';

@Module({
    imports: [CourseModule],
    providers: [StudentResolver, StudentService, StudentRepository],
    exports: [StudentService],
})
export class StudentModule { }
