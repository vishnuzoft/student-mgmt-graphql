import { Module } from '@nestjs/common';
import { StudentRepository } from './student.repository';
import { StudentResolver } from './student.resolver';
import { StudentService } from './student.service';

@Module({
    providers: [StudentResolver, StudentService, StudentRepository],
    exports: [StudentService],
})
export class StudentModule { }
