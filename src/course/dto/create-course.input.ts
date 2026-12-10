import { Field, Float, InputType } from '@nestjs/graphql';

@InputType()
export class CreateCourseInput {
    @Field(() => String)
    name: string;

    @Field(() => Float)
    fee: number;
}
