"use client";

import { GraphQLResult } from "aws-amplify/api";
import { graphqlOperation } from "@aws-amplify/api-graphql";
import { CreateCourseUserInfoInput, CreateCourseUserInfoMutation, CreateCourseUserInfoMutationVariables, UpdateCourseUserInfoInput, UpdateCourseUserInfoMutation, UpdateCourseUserInfoMutationVariables } from "@/API";
import { client } from "@/components/APIClientProvider";
import { createCourseUserInfo, updateCourseUserInfo } from "@/graphql/mutations";

export async function graphqlCreateCourseUserInfo(input: CreateCourseUserInfoInput) {
    const result = await client.graphql(
        graphqlOperation(
            createCourseUserInfo,
            {
                input,
            } as CreateCourseUserInfoMutationVariables
        )
    ) as GraphQLResult<CreateCourseUserInfoMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.createCourseUserInfo) { throw new Error("Failed to create CourseUserInfo"); }
    return result.data.createCourseUserInfo;
}

export async function graphqlUpdateCourseUserInfo(input: UpdateCourseUserInfoInput) {
    const result = await client.graphql(
        graphqlOperation(
            updateCourseUserInfo,
            {
                input,
            } as UpdateCourseUserInfoMutationVariables
        )
    ) as GraphQLResult<UpdateCourseUserInfoMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.updateCourseUserInfo) { throw new Error("Failed to update CourseUserInfo"); }
    return result.data.updateCourseUserInfo;
}
