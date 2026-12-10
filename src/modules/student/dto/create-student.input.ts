
import { Field, InputType, Int } from '@nestjs/graphql';
import { IsEmail, IsInt, IsString, Min } from 'class-validator';

@InputType()
export class CreateStudentInput {
    @Field(() => String)
    @IsString()
    name: string;

    @Field(() => String)
    @IsEmail()
    email: string;

    @Field(() => Int)
    @IsInt()
    @Min(1)
    age: number;
}
