import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreateStudentInput {
    @Field(() => String)
    name: string;

    @Field(() => String)
    email: string;

    @Field(() => Int)
    age: number;
}
