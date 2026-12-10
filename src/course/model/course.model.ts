import { Field, Float, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Course {
    @Field(() => ID)
    id: number;

    @Field(() => String)
    name: string;

    @Field(() => Float)
    fee: number;
}

@ObjectType()
export class StudentCourse extends Course {
    @Field(() => String)
    status: string;

    @Field(() => Date)
    enrolled_at: Date;
}
