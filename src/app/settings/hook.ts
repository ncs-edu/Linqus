"use client";

import { createContext, useContext, useMemo } from "react";
import { UseQueryResult } from "@tanstack/react-query";
import { Course, CourseGroup, SystemSetting } from "@/API";

export type ListQueries = {
    queryCourseGroups: UseQueryResult<CourseGroup[], Error>,
    queryCourses: UseQueryResult<Course[], Error>,
    querySystemSettings: UseQueryResult<SystemSetting[], Error>,
};
const defaultValue: ListQueries = {
    queryCourseGroups: {} as UseQueryResult<CourseGroup[], Error>,
    queryCourses: {} as UseQueryResult<Course[], Error>,
    querySystemSettings: {} as UseQueryResult<SystemSetting[], Error>,
};
export const ListQueriesContext = createContext<ListQueries>(defaultValue);
export const useListQueries = () => useContext(ListQueriesContext);

export function useCourseGroupOptions(groups: CourseGroup[] | undefined) {
    return useMemo(() => (groups ?? []).map(x => { return { label: x.name, value: x.id }; }).toSorted((a, b) => a.label.localeCompare(b.label)), [groups]);
}
