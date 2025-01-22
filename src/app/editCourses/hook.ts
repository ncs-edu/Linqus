"use client";

import { Course, CourseGroup } from "@/API";
import { UseQueryResult } from "@tanstack/react-query";
import { createContext, useContext } from "react";

export type ListQueries = {
    queryCourseGroups: UseQueryResult<CourseGroup[], Error>,
    queryCourses: UseQueryResult<Course[], Error>,
};
const defaultValue: ListQueries = {
    queryCourseGroups: {} as UseQueryResult<CourseGroup[], Error>,
    queryCourses: {} as UseQueryResult<Course[], Error>,
};
export const ListQueriesContext = createContext<ListQueries>(defaultValue);
export const useListQueries = () => useContext(ListQueriesContext);
