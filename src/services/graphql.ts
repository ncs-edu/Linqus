"use client";

import { GraphQLResult, graphqlOperation } from "@aws-amplify/api-graphql";
import { useQuery } from "@tanstack/react-query";
import { Course, CourseGroup, CourseResource, CourseResourcesByCourseIdQuery, CourseResourcesByCourseIdQueryVariables, CourseUserInfo, CourseUserInfosByCourseIdQuery, CourseUserInfosByCourseIdQueryVariables, CourseUserInfosByUserIdAndCourseIdQuery, CourseUserInfosByUserIdAndCourseIdQueryVariables, DeleteCourseResourceInput, DeleteCourseResourceMutation, DeleteCourseResourceMutationVariables, DeleteCourseUserInfoInput, DeleteCourseUserInfoMutation, DeleteCourseUserInfoMutationVariables, ExtraUserInfo, GetResourceURLQuery, GetResourceURLQueryVariables, GetSystemSettingQuery, GetSystemSettingQueryVariables, ListCourseGroupsQuery, ListCourseGroupsQueryVariables, ListCoursesQuery, ListCoursesQueryVariables, ListExtraUserInfosQuery, ListExtraUserInfosQueryVariables, ListSystemSettingsQuery, ListSystemSettingsQueryVariables, SystemSetting, UpdateExtraUserInfoInput, UpdateExtraUserInfoMutation, UpdateExtraUserInfoMutationVariables } from "@/API";
import { courseResourcesByCourseId, courseUserInfosByCourseId, courseUserInfosByUserIdAndCourseId, getResourceURL, getSystemSetting, listCourseGroups, listCourses, listExtraUserInfos, listSystemSettings } from "@/graphql/queries";
import { client } from "@/components/APIClientProvider";
import { deleteCourseResource, deleteCourseUserInfo, updateExtraUserInfo } from "@/graphql/mutations";
import { NextToken } from "@/types/graphql";
import { queryKeys } from "./queryKeys";

export async function graphqlUpdateExtraUserInfo(input: UpdateExtraUserInfoInput) {
    const result = await client.graphql(
        graphqlOperation(
            updateExtraUserInfo,
            {
                input
            } as UpdateExtraUserInfoMutationVariables
        )
    ) as GraphQLResult<UpdateExtraUserInfoMutation>;
    if (result.errors) throw new Error(JSON.stringify(result.errors));
    if (!result.data?.updateExtraUserInfo) throw new Error("Failed to update ExtraUserInfo");
    return result.data?.updateExtraUserInfo;
}

async function graphqlListAllExtraUserInfos() {
    const users: ExtraUserInfo[] = [];

    let nextToken: string | null | undefined = undefined;
    do {
        const result = await client.graphql(
            graphqlOperation(
                listExtraUserInfos,
                {
                    nextToken,
                } as ListExtraUserInfosQueryVariables
            )
        ) as GraphQLResult<ListExtraUserInfosQuery>;
        if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
        for (const item of result.data?.listExtraUserInfos?.items ?? []) {
            if (item) {
                users.push(item);
            }
        }
        nextToken = result.data?.listExtraUserInfos?.nextToken ?? undefined;
    } while(!!nextToken);

    return users;
}

export function useListAllExtraUserInfos(staleTime?: number) {
    return useQuery({
        queryKey: queryKeys.graphqlListAllExtraUserInfos,
        queryFn: graphqlListAllExtraUserInfos,
        ...(!!staleTime && {staleTime }),
    });
}

async function graphqlListAllSystemSettings() {
    const systemSettings: SystemSetting[] = [];

    let nextToken: NextToken = undefined;
    do {
        const result = await client.graphql(
            graphqlOperation(
                listSystemSettings,
                {
                    nextToken
                } as ListSystemSettingsQueryVariables
            )
        ) as GraphQLResult<ListSystemSettingsQuery>;
        if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
        for(const item of result.data.listSystemSettings?.items ?? []) {
            if (item) {
                systemSettings.push(item);
            }
        }
        nextToken = result.data.listSystemSettings?.nextToken;
    } while(nextToken);

    return systemSettings;
}

export function useListAllSystemSettings(staleTime?: number) {
    return useQuery({
        queryKey: queryKeys.graphqlListAllSystemSettings,
        queryFn: graphqlListAllSystemSettings,
        ...(!!staleTime && {staleTime }),
    });
}

async function graphqlGetSystemSetting(id: string) {
    const result = await client.graphql(
        graphqlOperation(
            getSystemSetting,
            {
                id,
            } as GetSystemSettingQueryVariables
        )
    ) as GraphQLResult<GetSystemSettingQuery>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.getSystemSetting) { throw new Error("Failed to get SystemSetting"); }
    return result.data.getSystemSetting;
}

export function useGetSystemSetting(id: string, staleTime?: number) {
    return useQuery({
        queryKey: queryKeys.graphqlGetSystemSetting(id),
        async queryFn() { return await graphqlGetSystemSetting(id); },
        ...(!!staleTime && {staleTime }),
    });
}

async function graphqlListAllCourseGroups() {
    const groups: CourseGroup[] = [];

    let nextToken: NextToken = undefined;
    do {
        const result = await client.graphql(
            graphqlOperation(
                listCourseGroups,
                {
                    nextToken,
                } as ListCourseGroupsQueryVariables
            )
        ) as GraphQLResult<ListCourseGroupsQuery>;
        if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
        for (const item of result.data?.listCourseGroups?.items ?? []) {
            if (item) {
                groups.push(item);
            }
        }
        nextToken = result.data.listCourseGroups?.nextToken ?? undefined;
    } while(!!nextToken);

    return groups;
}

export function useListAllCourseGroups(staleTime?: number) {
    return useQuery({
        queryKey: queryKeys.graphqlListAllCourseGroups,
        queryFn: graphqlListAllCourseGroups,
        ...(!!staleTime && {staleTime }),
    });
}

async function graphqlListAllCourses() {
    const courses: Course[] = [];

    let nextToken: NextToken = undefined;
    do {
        const result = await client.graphql(
            graphqlOperation(
                listCourses,
                {
                    nextToken,
                } as ListCoursesQueryVariables
            )
        ) as GraphQLResult<ListCoursesQuery>;
        if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
        for(const item of result.data.listCourses?.items ?? []) {
            if (item) {
                courses.push(item);
            }
        }
        nextToken = result.data.listCourses?.nextToken ?? undefined;
    } while(!!nextToken);

    return courses;
}

export function useListAllCourses(staleTime?: number) {
    return useQuery({
        queryKey: queryKeys.graphqlListAllCourses,
        queryFn: graphqlListAllCourses,
        ...(!!staleTime && {staleTime }),
    })
}

export async function graphqlCourseUserInfosByCourseId(courseId: string) {
    const users: CourseUserInfo[] = [];

    let nextToken: NextToken = undefined;
    do {
        const result = await client.graphql(
            graphqlOperation(
                courseUserInfosByCourseId,
                {
                    courseId,
                    nextToken,
                } as CourseUserInfosByCourseIdQueryVariables
            )
        ) as GraphQLResult<CourseUserInfosByCourseIdQuery>;
        if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
        for (const item of result.data.courseUserInfosByCourseId?.items ?? []) {
            if (item) {
                users.push(item);
            }
        }
        nextToken = result.data.courseUserInfosByCourseId?.nextToken ?? undefined;
    } while(!!nextToken);

    return users;
}

export function useListAllCourseUserInfosByCourseId(courseId: string, staleTime?: number) {
    return useQuery({
        queryKey: queryKeys.graphqlCourseUserInfosByCourseId(courseId),
        async queryFn() { return await graphqlCourseUserInfosByCourseId(courseId); },
        ...(!!staleTime && {staleTime }),
    })
}

export async function graphqlCourseUserInfosByUserIdAndCourseId(userId: string, courseId?: string) {
    const users: CourseUserInfo[] = [];

    let nextToken: NextToken = undefined;
    do {
        const result = await client.graphql(
            graphqlOperation(
                courseUserInfosByUserIdAndCourseId,
                {
                    userId,
                    ...(!!courseId && { courseId: { eq: courseId } }),
                    nextToken,
                } as CourseUserInfosByUserIdAndCourseIdQueryVariables
            )
        ) as GraphQLResult<CourseUserInfosByUserIdAndCourseIdQuery>;
        if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
        for(const item of result.data.courseUserInfosByUserIdAndCourseId?.items ?? []) {
            if (item) {
                users.push(item);
            }
        }
        nextToken = result.data.courseUserInfosByUserIdAndCourseId?.nextToken ?? undefined;
    } while(!!nextToken);

    return users;
}

export function useListAllCourseUserInfosByUserId(userId: string, staleTime?: number) {
    return useQuery({
        queryKey: queryKeys.graphqlCourseUserInfosByUserIdAndCourseId(userId),
        async queryFn() { return await graphqlCourseUserInfosByUserIdAndCourseId(userId); },
        ...(!!staleTime && {staleTime }),
    });
}

export function useListAllCourseUserInfosByUserIdAndCourseId(userId: string, courseId: string, staleTime?: number) {
    return useQuery({
        queryKey: queryKeys.graphqlCourseUserInfosByUserIdAndCourseId(userId, courseId),
        async queryFn() { return await graphqlCourseUserInfosByUserIdAndCourseId(userId, courseId); },
        ...(!!staleTime && {staleTime }),
    });
}

export async function graphqlCourseResourcesByCourseId(courseId: string) {
    const resources: CourseResource[] = [];

    let nextToken: NextToken = undefined;
    do {
        const result = await client.graphql(
            graphqlOperation(
                courseResourcesByCourseId,
                {
                    courseId,
                    nextToken,
                } as CourseResourcesByCourseIdQueryVariables
            )
        ) as GraphQLResult<CourseResourcesByCourseIdQuery>;
        if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
        for(const item of result.data.courseResourcesByCourseId?.items ?? []) {
            if (item) {
                resources.push(item);
            }
        }
        nextToken = result.data.courseResourcesByCourseId?.nextToken ?? undefined;
    } while(!!nextToken);

    return resources;
}

export function useListAllCourseResourcesByCourseId(courseId: string, staleTime?: number) {
    return useQuery({
        queryKey: queryKeys.graphqlCourseResourcesByCourseId(courseId),
        async queryFn() { return await graphqlCourseResourcesByCourseId(courseId); },
        ...(!!staleTime && {staleTime }),
    });
}

export async function graphqlDeleteCourseResource(input: DeleteCourseResourceInput) {
    const result = await client.graphql(
        graphqlOperation(
            deleteCourseResource,
            {
                input,
            } as DeleteCourseResourceMutationVariables
        )
    ) as GraphQLResult<DeleteCourseResourceMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.deleteCourseResource) { throw new Error("Failed to delete CourseResource"); }
    return result.data.deleteCourseResource;
}

export async function graphqlDeleteCourseUserInfo(input: DeleteCourseUserInfoInput) {
    const result = await client.graphql(
        graphqlOperation(
            deleteCourseUserInfo,
            {
                input,
            } as DeleteCourseUserInfoMutationVariables
        )
    ) as GraphQLResult<DeleteCourseUserInfoMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.deleteCourseUserInfo) { throw new Error("Failed to delete CourseUserInfo"); }
    return result.data.deleteCourseUserInfo;
}

// miracalGetResourceURL
export async function graphqlGetResourceURL(filePath: string) {
    const result = await client.graphql(
        graphqlOperation(
            getResourceURL,
            {
                filePath,
            } as GetResourceURLQueryVariables
        )
    ) as GraphQLResult<GetResourceURLQuery>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.getResourceURL) { throw new Error("data not found"); }
    return result.data.getResourceURL;
}
