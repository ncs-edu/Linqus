"use client";

import { useMemo } from "react";
import { useAuthState } from "@/hooks/auth";
import { useListAllCourseGroups, useListAllCourseUserInfosByUserId, useListAllCourses } from "@/services/graphql";
import { ListQueries, ListQueriesContext } from "./hook";

export default function Layout({
    children,
}: {
    children: React.ReactNode,
}) {
    const authState = useAuthState();
    const userId = authState.username ?? "";
    const queryCourseGroups = useListAllCourseGroups();
    const queryCourses = useListAllCourses();
    const queryCourseUserInfosByUser = useListAllCourseUserInfosByUserId(userId);
    const courseIdSet = useMemo(() => {
        const t = new Date();
        const currentDate = new Date(t.getFullYear(), t.getMonth(), t.getDate());
        const courseIds = (queryCourseUserInfosByUser.data ?? [])
                            .filter(x => {
                                if (!x.beginDate) {
                                    return true;
                                }
                                const tmp = new Date(x.beginDate);
                                const beginDate = new Date(tmp.getFullYear(), tmp.getMonth(), tmp.getDate());
                                return beginDate <= currentDate;
                            })
                            .filter(x => {
                                if (!x.endDate) {
                                    return true;
                                }
                                const tmp = new Date(x.endDate);
                                const endDate = new Date(tmp.getFullYear(), tmp.getMonth(), tmp.getDate());
                                return currentDate <= endDate;
                            })
                            .map(x => x.courseId);
        return new Set(courseIds);
    }, [queryCourseUserInfosByUser.data]);
    const queries: ListQueries = useMemo(() => ({
        queryCourseGroups,
        queryCourses,
        queryCourseUserInfosByUser,
        courseIdSet,
        authState,
    }), [queryCourseGroups, queryCourses, queryCourseUserInfosByUser, courseIdSet, authState]);
    return (
        <ListQueriesContext.Provider value={queries}>
            {children}
        </ListQueriesContext.Provider>
    );
}
