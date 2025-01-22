"use client";

import { createContext, useContext } from "react";
import { UseQueryResult } from "@tanstack/react-query";
import { Course, CourseGroup, CourseUserInfo } from "@/API";
import { AuthState } from "@/hooks/auth";

export type ListQueries = {
    queryCourseGroups: UseQueryResult<CourseGroup[], Error>,
    queryCourses: UseQueryResult<Course[], Error>,
    queryCourseUserInfosByUser: UseQueryResult<CourseUserInfo[], Error>,
    courseIdSet: Set<string>,
    authState: AuthState,
};
const defaultValue: ListQueries = {
    queryCourseGroups: {} as UseQueryResult<CourseGroup[], Error>,
    queryCourses: {} as UseQueryResult<Course[], Error>,
    queryCourseUserInfosByUser: {} as UseQueryResult<CourseUserInfo[], Error>,
    courseIdSet: {} as Set<string>,
    authState: {} as AuthState,
};
export const ListQueriesContext = createContext<ListQueries>(defaultValue);
export const useListQueries = () => useContext(ListQueriesContext);
