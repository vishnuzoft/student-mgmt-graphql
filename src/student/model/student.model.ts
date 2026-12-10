import { Field, ID, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Student {
    @Field(() => ID)
    id: number;

    @Field(() => String)
    name: string;

    @Field(() => String)
    email: string;

    @Field(() => Int)
    age: number;
}
