"use client";

import { useMemo, useState } from "react";
import { useListAllCourseResourcesByCourseId } from "@/services/graphql";
import { useListQueries } from "../../hook";
import { CourseResourceContext, ExpandMap } from "./hook";

export default function Layout({
    children,
    params,
}: {
    children: React.ReactNode,
    params: { groupId: string, courseId: string},
}) {
    const groupId = decodeURIComponent(params.groupId);
    const courseId = decodeURIComponent(params.courseId);
    const queries = useListQueries();
    const authState = queries.authState;
    const group = useMemo(() => (queries.queryCourseGroups.data ?? []).find(x => x.id === groupId), [queries.queryCourseGroups.data, groupId]);
    const course = useMemo(() => (queries.queryCourses.data ?? []).find(x => x.id === courseId && (authState.groups?.admins || queries.courseIdSet.has(courseId))), [queries.queryCourses.data, queries.courseIdSet, courseId, authState.groups?.admins]);
    const coureeResourcesQuery = useListAllCourseResourcesByCourseId(course?.id ?? "");
    const [linkListShown, setLinkListShown] = useState(false);
    const [scrollTop, setScrollTop] = useState(0);
    const [expandMap, setExpandMap] = useState<ExpandMap>({});
    const value = {
        groupId,
        courseId,
        group,
        course,
        query: coureeResourcesQuery,
        linkListShown,
        setLinkListShown,
        scrollTop,
        setScrollTop,
        expandMap,
        setExpandMap,
    };
    return (
        <CourseResourceContext.Provider value={value}>
            {children}
        </CourseResourceContext.Provider>
    );
}
