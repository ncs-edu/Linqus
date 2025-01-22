"use client";

import { createContext, Dispatch, SetStateAction, useContext } from "react";
import { UseQueryResult } from "@tanstack/react-query";
import { Course, CourseGroup, CourseResource } from "@/API";

export type ExpandMap = {
    [key: string]: boolean,
};

type CourseResourceData = {
    groupId: string,
    courseId: string,
    group?: CourseGroup,
    course?: Course,
    query: UseQueryResult<CourseResource[], Error>,

    expandMap: ExpandMap,
    setExpandMap: Dispatch<SetStateAction<ExpandMap>>,
};
const defaultValue = {} as CourseResourceData;

export const CourseResourceContext = createContext(defaultValue);
export const useCourseResource = () => useContext(CourseResourceContext);
