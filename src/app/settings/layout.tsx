"use client";

import { useListAllCourseGroups, useListAllCourses } from "@/services/graphql";
import { ListQueries, ListQueriesContext } from "./hook";

export default function Layout({
    children,
}: {
    children: React.ReactNode
}) {
    const queries: ListQueries = {
        queryCourseGroups: useListAllCourseGroups(),
        queryCourses: useListAllCourses(),
    };
    return (
        <ListQueriesContext.Provider value={queries}>
            {children}
        </ListQueriesContext.Provider>
    );
}
