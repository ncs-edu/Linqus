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
    params: { groupId: string, courseId: string },
}) {
    const groupId = decodeURIComponent(params.groupId);
    const courseId = decodeURIComponent(params.courseId);
    const queries = useListQueries();
    const group = useMemo(() => (queries.queryCourseGroups.data ?? []).find(x => x.id === groupId), [queries.queryCourseGroups.data, groupId]);
    const course = useMemo(() => (queries.queryCourses.data ?? []).find(x => x.id === courseId), [queries.queryCourses.data, courseId]);
    const coureeResourcesQuery = useListAllCourseResourcesByCourseId(courseId);
    const [expandMap, setExpandMap] = useState<ExpandMap>({});
    const value = {
        groupId,
        courseId,
        group,
        course,
        query: coureeResourcesQuery,
        expandMap,
        setExpandMap,
    };
    return (
        <CourseResourceContext.Provider value={value}>
            {children}
        </CourseResourceContext.Provider>
    );
}
