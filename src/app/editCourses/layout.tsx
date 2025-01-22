"use client";

import { useMemo } from "react";
import { useListAllCourseGroups, useListAllCourses } from "@/services/graphql";
import { ListQueries, ListQueriesContext } from "./hook";

export default function Layout({
    children,
}: {
    children: React.ReactNode,
}) {
    const queryCourseGroups = useListAllCourseGroups();
    const queryCourses = useListAllCourses();
    const queries: ListQueries = useMemo(() => ({
        queryCourseGroups,
        queryCourses,
    }), [queryCourseGroups, queryCourses]);
    return (
        <ListQueriesContext.Provider value={queries}>
            {children}
        </ListQueriesContext.Provider>
    );
}
