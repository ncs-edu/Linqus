"use client";

import { GraphQLResult } from "aws-amplify/api";
import { graphqlOperation } from "@aws-amplify/api-graphql";
import { CreateCourseInput, CreateCourseMutation, CreateCourseMutationVariables, DeleteCourseInput, DeleteCourseMutation, DeleteCourseMutationVariables, UpdateCourseInput, UpdateCourseMutation, UpdateCourseMutationVariables } from "@/API";
import { createCourse, deleteCourse, updateCourse } from "@/graphql/mutations";
import { client } from "@/components/APIClientProvider";

export async function graphqlCreateCourse(input: CreateCourseInput) {
    const result = await client.graphql(
        graphqlOperation(
            createCourse,
            {
                input,
            } as CreateCourseMutationVariables
        )
    ) as GraphQLResult<CreateCourseMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.createCourse) { throw new Error("Failed to create Course"); }
    return result.data.createCourse;
}

export async function graphqlUpdateCourse(input: UpdateCourseInput) {
    const result = await client.graphql(
        graphqlOperation(
            updateCourse,
            {
                input,
            } as UpdateCourseMutationVariables
        )
    ) as GraphQLResult<UpdateCourseMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.updateCourse) { throw new Error("Failed to update Course"); }
    return result.data.updateCourse;
}

export async function graphqlDeleteCourse(input: DeleteCourseInput) {
    const result = await client.graphql(
        graphqlOperation(
            deleteCourse,
            {
                input,
            } as DeleteCourseMutationVariables
        )
    ) as GraphQLResult<DeleteCourseMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.deleteCourse) { throw new Error("Failed to delete Course"); }
    return result.data.deleteCourse;
}
