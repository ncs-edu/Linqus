"use client";

import { createContext, Dispatch, SetStateAction, useContext } from "react";
import { UseQueryResult } from "@tanstack/react-query";
import { Course, CourseGroup, CourseResource } from "@/API";

// リンクリストの階層を展開しているかどうかのMap
export type ExpandMap = {
    [key: string]: boolean,
};

type CourseResourceData = {
    groupId: string,
    courseId: string,
    group?: CourseGroup,
    course?: Course,
    query: UseQueryResult<CourseResource[], Error>,
    // リンクリストを表示するかどうかのState
    linkListShown: boolean,
    setLinkListShown: Dispatch<SetStateAction<boolean>>,
    // リンクリストのスクロール量のState
    scrollTop: number,
    setScrollTop: Dispatch<SetStateAction<number>>,
    // リンクリストの階層を展開しているかどうかのMapのState
    expandMap: ExpandMap,
    setExpandMap: Dispatch<SetStateAction<ExpandMap>>,
};
const defaultValue = {} as CourseResourceData;

export const CourseResourceContext = createContext(defaultValue);
export const useCourseResource = () => useContext(CourseResourceContext);
