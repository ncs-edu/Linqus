"use client";

import { useCallback, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useListAllUsers } from "@/services/AdminQueries";
import { useListAllCourseUserInfosByCourseId, useListAllExtraUserInfos } from "@/services/graphql";
import { AdminQueriesUser } from "@/types/user";
import { queryKeys } from "@/services/queryKeys";

export type CourseUser = AdminQueriesUser & {
    // graphqlのCourseUserに登録されていれば受講者
    isMember: boolean,

    // graphqlのCourseUserInfoから取得したデータ
    infoId?: string,
    beginDate?: Date,
    endDate?: Date,

    // graphqlのExtraUserInfoから取得したデータ
    supplementCategory?: string,
    supplement?: string,
};

export type UseCourseUsersResult = {
    data: CourseUser[],
    isLoading: boolean,
    isFetched: boolean,
    invalidate: () => void,
};

export function useCourseUsers(courseId: string) {
    const queryUsers = useListAllUsers();
    const queryInfos = useListAllCourseUserInfosByCourseId(courseId);
    const queryExtras = useListAllExtraUserInfos();
    const queryClient = useQueryClient();
    const invalidate = useCallback(() => {
        queryClient.invalidateQueries({ queryKey: queryKeys.graphqlCourseUserInfosByCourseId(courseId) });
    }, [queryClient, courseId]);
    const isLoading = queryUsers.isLoading || queryInfos.isLoading || queryExtras.isLoading;
    const isFetched = queryUsers.isFetched && queryInfos.isFetched && queryExtras.isFetched;
    return useMemo(() => {
        let data = [] as CourseUser[];
        if (isFetched) {
            const userMap = new Map<string, CourseUser>((queryUsers.data ?? []).map(x => [x.id, { ...x, isMember: false }]));

            for (const info of (queryInfos.data ?? [])) {
                // cognitoのusernameは小文字に変換されて登録されるため、キーを小文字にしてMapから取得
                const user = userMap.get(info.userId.toLowerCase());
                if (!!user) {
                    user.isMember = true;
                    user.infoId = info.id;
                    if (!!info.beginDate) {
                        user.beginDate = new Date(info.beginDate);
                    }
                    if (!!info.endDate) {
                        user.endDate = new Date(info.endDate);
                    }
                }
            }

            for (const extra of (queryExtras.data ?? [])) {
                // cognitoのusernameは小文字に変換されて登録されるため、キーを小文字にしてMapから取得
                const user = userMap.get(extra.id.toLowerCase());
                if (!!user) {
                    if (!!extra.supplementCategory) {
                        user.supplementCategory = extra.supplementCategory;
                    }
                    if (!!extra.supplement) {
                        user.supplement = extra.supplement;
                    }
                }
            }
            data = Array.from(userMap.values());
        }

        return {
            data,
            isLoading,
            isFetched,
            invalidate,
        };
    }, [queryUsers.data, queryInfos.data, queryExtras.data, isLoading, isFetched, invalidate]);
}
