"use client";

import { GraphQLResult } from "aws-amplify/api";
import { graphqlOperation } from "@aws-amplify/api-graphql";
import { QueryClient } from "@tanstack/react-query";
import { CreateExtraUserInfoInput, CreateExtraUserInfoMutation, CreateExtraUserInfoMutationVariables, DeleteExtraUserInfoInput, DeleteExtraUserInfoMutation, DeleteExtraUserInfoMutationVariables } from "@/API";
import { client } from "@/components/APIClientProvider";
import { createExtraUserInfo, deleteExtraUserInfo } from "@/graphql/mutations";
import { addUserToGroup, createUser, deleteUser } from "@/services/AdminQueries";
import { queryKeys } from "@/services/queryKeys";
import { graphqlCourseUserInfosByUserIdAndCourseId, graphqlDeleteCourseUserInfo } from "@/services/graphql";
import { LinqusUser } from "@/types/user";

async function graphqlCreateExtraUserInfo(input: CreateExtraUserInfoInput) {
    const result = await client.graphql(
        graphqlOperation(
            createExtraUserInfo,
            {
                input
            } as CreateExtraUserInfoMutationVariables
        )
    ) as GraphQLResult<CreateExtraUserInfoMutation>;
    if (result.errors) throw new Error(JSON.stringify(result.errors));
    if (!result.data?.createExtraUserInfo) throw new Error("Failed to create ExtraUserInfo");
    return result.data?.createExtraUserInfo;
}

export async function createLinqusUser(user: LinqusUser, initialPassword: string) {
    // cognitoユーザー作成
    await createUser(user, initialPassword);

    try {
        // cognitoのグループに追加
        await addUserToGroup(user, user.isAdmin ? "admins" : "users");

        // ExtraUserInfoにデータ追加
        const input: CreateExtraUserInfoInput = {
            id: user.id,
            supplementCategory: user.supplementCategory,
            supplement: user.supplement,
        };
        const createdExtraUserInfo = await graphqlCreateExtraUserInfo(input);
        //console.log(createdExtraUserInfo);

        return {
            ...createdExtraUserInfo,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
        } as LinqusUser;
    } catch (err) {
        // cognitoユーザー作成後にエラー発生したらユーザーを削除する
        await deleteUser(user);

        throw err;
    }
}

async function graphqlDeleteExtraUserInfo(input: DeleteExtraUserInfoInput) {
    const result = await client.graphql(
        graphqlOperation(
            deleteExtraUserInfo,
            {
                input,
            } as DeleteExtraUserInfoMutationVariables
        )
    ) as GraphQLResult<DeleteExtraUserInfoMutation>;
    if (result.errors) throw new Error(JSON.stringify(result.errors));
    if (!result.data?.deleteExtraUserInfo) throw new Error("Failed to delete ExtraUserInfo");
    return result.data?.deleteExtraUserInfo;
}

export async function deleteLinqusUser(user: LinqusUser) {
    // cognitoのユーザーを削除
    await deleteUser(user);

    // ExtraUserInfoを削除
    const input: DeleteExtraUserInfoInput = {
        id: user.id,
    };
    const deletedExtraUserInfo = await graphqlDeleteExtraUserInfo(input);

    // CourseUserInfoを削除
    const courseUserInfos = await graphqlCourseUserInfosByUserIdAndCourseId(user.id);
    const deletedCourseUserInfos = await Promise.all(courseUserInfos.map(x => graphqlDeleteCourseUserInfo({ id: x.id })));

    return {
        user,
        deletedExtraUserInfo,
        deletedCourseUserInfos,
    };
}

export function invalidateLinqusUserQuery(queryClient: QueryClient) {
    queryClient.invalidateQueries({ queryKey: queryKeys.listAllUsers });
    queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllExtraUserInfos });
}
