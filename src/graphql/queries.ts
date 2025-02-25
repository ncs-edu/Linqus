/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedQuery<InputType, OutputType> = string & {
  __generatedQueryInput: InputType;
  __generatedQueryOutput: OutputType;
};

export const getResourceURL = /* GraphQL */ `query GetResourceURL($filePath: String!) {
  getResourceURL(filePath: $filePath)
}
` as GeneratedQuery<
  APITypes.GetResourceURLQueryVariables,
  APITypes.GetResourceURLQuery
>;
export const getExtraUserInfo = /* GraphQL */ `query GetExtraUserInfo($id: ID!) {
  getExtraUserInfo(id: $id) {
    id
    supplementCategory
    supplement
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetExtraUserInfoQueryVariables,
  APITypes.GetExtraUserInfoQuery
>;
export const listExtraUserInfos = /* GraphQL */ `query ListExtraUserInfos(
  $filter: ModelExtraUserInfoFilterInput
  $limit: Int
  $nextToken: String
) {
  listExtraUserInfos(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      supplementCategory
      supplement
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListExtraUserInfosQueryVariables,
  APITypes.ListExtraUserInfosQuery
>;
export const getCourseGroup = /* GraphQL */ `query GetCourseGroup($id: ID!) {
  getCourseGroup(id: $id) {
    id
    name
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetCourseGroupQueryVariables,
  APITypes.GetCourseGroupQuery
>;
export const listCourseGroups = /* GraphQL */ `query ListCourseGroups(
  $filter: ModelCourseGroupFilterInput
  $limit: Int
  $nextToken: String
) {
  listCourseGroups(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      name
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCourseGroupsQueryVariables,
  APITypes.ListCourseGroupsQuery
>;
export const getCourse = /* GraphQL */ `query GetCourse($id: ID!) {
  getCourse(id: $id) {
    id
    name
    groupId
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<APITypes.GetCourseQueryVariables, APITypes.GetCourseQuery>;
export const listCourses = /* GraphQL */ `query ListCourses(
  $filter: ModelCourseFilterInput
  $limit: Int
  $nextToken: String
) {
  listCourses(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      name
      groupId
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCoursesQueryVariables,
  APITypes.ListCoursesQuery
>;
export const getCourseUserInfo = /* GraphQL */ `query GetCourseUserInfo($id: ID!) {
  getCourseUserInfo(id: $id) {
    id
    userId
    courseId
    beginDate
    endDate
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetCourseUserInfoQueryVariables,
  APITypes.GetCourseUserInfoQuery
>;
export const listCourseUserInfos = /* GraphQL */ `query ListCourseUserInfos(
  $filter: ModelCourseUserInfoFilterInput
  $limit: Int
  $nextToken: String
) {
  listCourseUserInfos(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      userId
      courseId
      beginDate
      endDate
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCourseUserInfosQueryVariables,
  APITypes.ListCourseUserInfosQuery
>;
export const courseUserInfosByUserIdAndCourseId = /* GraphQL */ `query CourseUserInfosByUserIdAndCourseId(
  $userId: ID!
  $courseId: ModelIDKeyConditionInput
  $sortDirection: ModelSortDirection
  $filter: ModelCourseUserInfoFilterInput
  $limit: Int
  $nextToken: String
) {
  courseUserInfosByUserIdAndCourseId(
    userId: $userId
    courseId: $courseId
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      userId
      courseId
      beginDate
      endDate
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.CourseUserInfosByUserIdAndCourseIdQueryVariables,
  APITypes.CourseUserInfosByUserIdAndCourseIdQuery
>;
export const courseUserInfosByCourseId = /* GraphQL */ `query CourseUserInfosByCourseId(
  $courseId: ID!
  $sortDirection: ModelSortDirection
  $filter: ModelCourseUserInfoFilterInput
  $limit: Int
  $nextToken: String
) {
  courseUserInfosByCourseId(
    courseId: $courseId
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      userId
      courseId
      beginDate
      endDate
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.CourseUserInfosByCourseIdQueryVariables,
  APITypes.CourseUserInfosByCourseIdQuery
>;
export const getCourseResource = /* GraphQL */ `query GetCourseResource($id: ID!) {
  getCourseResource(id: $id) {
    id
    courseId
    name
    no
    textPath
    exercisePath
    sampleCodePath
    videoPath
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetCourseResourceQueryVariables,
  APITypes.GetCourseResourceQuery
>;
export const listCourseResources = /* GraphQL */ `query ListCourseResources(
  $filter: ModelCourseResourceFilterInput
  $limit: Int
  $nextToken: String
) {
  listCourseResources(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      courseId
      name
      no
      textPath
      exercisePath
      sampleCodePath
      videoPath
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListCourseResourcesQueryVariables,
  APITypes.ListCourseResourcesQuery
>;
export const courseResourcesByCourseId = /* GraphQL */ `query CourseResourcesByCourseId(
  $courseId: ID!
  $sortDirection: ModelSortDirection
  $filter: ModelCourseResourceFilterInput
  $limit: Int
  $nextToken: String
) {
  courseResourcesByCourseId(
    courseId: $courseId
    sortDirection: $sortDirection
    filter: $filter
    limit: $limit
    nextToken: $nextToken
  ) {
    items {
      id
      courseId
      name
      no
      textPath
      exercisePath
      sampleCodePath
      videoPath
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.CourseResourcesByCourseIdQueryVariables,
  APITypes.CourseResourcesByCourseIdQuery
>;
export const getSystemSetting = /* GraphQL */ `query GetSystemSetting($id: ID!) {
  getSystemSetting(id: $id) {
    id
    value
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedQuery<
  APITypes.GetSystemSettingQueryVariables,
  APITypes.GetSystemSettingQuery
>;
export const listSystemSettings = /* GraphQL */ `query ListSystemSettings(
  $filter: ModelSystemSettingFilterInput
  $limit: Int
  $nextToken: String
) {
  listSystemSettings(filter: $filter, limit: $limit, nextToken: $nextToken) {
    items {
      id
      value
      createdAt
      updatedAt
      __typename
    }
    nextToken
    __typename
  }
}
` as GeneratedQuery<
  APITypes.ListSystemSettingsQueryVariables,
  APITypes.ListSystemSettingsQuery
>;
