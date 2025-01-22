"use client";

import { GraphQLResult } from "aws-amplify/api";
import { graphqlOperation } from "@aws-amplify/api-graphql";
import { CreateCourseResourceInput, CreateCourseResourceMutation, CreateCourseResourceMutationVariables, UpdateCourseResourceInput, UpdateCourseResourceMutation, UpdateCourseResourceMutationVariables } from "@/API";
import { client } from "@/components/APIClientProvider";
import { createCourseResource, updateCourseResource } from "@/graphql/mutations";

export async function graphqlCreateCourseResource(input: CreateCourseResourceInput) {
    const result = await client.graphql(
        graphqlOperation(
            createCourseResource,
            {
                input,
            } as CreateCourseResourceMutationVariables
        )
    ) as GraphQLResult<CreateCourseResourceMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.createCourseResource) { throw new Error("Failed to create CourseResourece"); }
    return result.data.createCourseResource;
}

export async function graphqlUpdateCourseResource(input: UpdateCourseResourceInput) {
    const result = await client.graphql(
        graphqlOperation(
            updateCourseResource,
            {
                input,
            } as UpdateCourseResourceMutationVariables
        )
    ) as GraphQLResult<UpdateCourseResourceMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.updateCourseResource) { throw new Error("Failed to update CourseResult"); }
    return result.data.updateCourseResource;
}
