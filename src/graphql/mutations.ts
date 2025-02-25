/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedMutation<InputType, OutputType> = string & {
  __generatedMutationInput: InputType;
  __generatedMutationOutput: OutputType;
};

export const createExtraUserInfo = /* GraphQL */ `mutation CreateExtraUserInfo(
  $input: CreateExtraUserInfoInput!
  $condition: ModelExtraUserInfoConditionInput
) {
  createExtraUserInfo(input: $input, condition: $condition) {
    id
    supplementCategory
    supplement
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateExtraUserInfoMutationVariables,
  APITypes.CreateExtraUserInfoMutation
>;
export const updateExtraUserInfo = /* GraphQL */ `mutation UpdateExtraUserInfo(
  $input: UpdateExtraUserInfoInput!
  $condition: ModelExtraUserInfoConditionInput
) {
  updateExtraUserInfo(input: $input, condition: $condition) {
    id
    supplementCategory
    supplement
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateExtraUserInfoMutationVariables,
  APITypes.UpdateExtraUserInfoMutation
>;
export const deleteExtraUserInfo = /* GraphQL */ `mutation DeleteExtraUserInfo(
  $input: DeleteExtraUserInfoInput!
  $condition: ModelExtraUserInfoConditionInput
) {
  deleteExtraUserInfo(input: $input, condition: $condition) {
    id
    supplementCategory
    supplement
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteExtraUserInfoMutationVariables,
  APITypes.DeleteExtraUserInfoMutation
>;
export const createCourseGroup = /* GraphQL */ `mutation CreateCourseGroup(
  $input: CreateCourseGroupInput!
  $condition: ModelCourseGroupConditionInput
) {
  createCourseGroup(input: $input, condition: $condition) {
    id
    name
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateCourseGroupMutationVariables,
  APITypes.CreateCourseGroupMutation
>;
export const updateCourseGroup = /* GraphQL */ `mutation UpdateCourseGroup(
  $input: UpdateCourseGroupInput!
  $condition: ModelCourseGroupConditionInput
) {
  updateCourseGroup(input: $input, condition: $condition) {
    id
    name
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateCourseGroupMutationVariables,
  APITypes.UpdateCourseGroupMutation
>;
export const deleteCourseGroup = /* GraphQL */ `mutation DeleteCourseGroup(
  $input: DeleteCourseGroupInput!
  $condition: ModelCourseGroupConditionInput
) {
  deleteCourseGroup(input: $input, condition: $condition) {
    id
    name
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteCourseGroupMutationVariables,
  APITypes.DeleteCourseGroupMutation
>;
export const createCourse = /* GraphQL */ `mutation CreateCourse(
  $input: CreateCourseInput!
  $condition: ModelCourseConditionInput
) {
  createCourse(input: $input, condition: $condition) {
    id
    name
    groupId
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateCourseMutationVariables,
  APITypes.CreateCourseMutation
>;
export const updateCourse = /* GraphQL */ `mutation UpdateCourse(
  $input: UpdateCourseInput!
  $condition: ModelCourseConditionInput
) {
  updateCourse(input: $input, condition: $condition) {
    id
    name
    groupId
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateCourseMutationVariables,
  APITypes.UpdateCourseMutation
>;
export const deleteCourse = /* GraphQL */ `mutation DeleteCourse(
  $input: DeleteCourseInput!
  $condition: ModelCourseConditionInput
) {
  deleteCourse(input: $input, condition: $condition) {
    id
    name
    groupId
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteCourseMutationVariables,
  APITypes.DeleteCourseMutation
>;
export const createCourseUserInfo = /* GraphQL */ `mutation CreateCourseUserInfo(
  $input: CreateCourseUserInfoInput!
  $condition: ModelCourseUserInfoConditionInput
) {
  createCourseUserInfo(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateCourseUserInfoMutationVariables,
  APITypes.CreateCourseUserInfoMutation
>;
export const updateCourseUserInfo = /* GraphQL */ `mutation UpdateCourseUserInfo(
  $input: UpdateCourseUserInfoInput!
  $condition: ModelCourseUserInfoConditionInput
) {
  updateCourseUserInfo(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateCourseUserInfoMutationVariables,
  APITypes.UpdateCourseUserInfoMutation
>;
export const deleteCourseUserInfo = /* GraphQL */ `mutation DeleteCourseUserInfo(
  $input: DeleteCourseUserInfoInput!
  $condition: ModelCourseUserInfoConditionInput
) {
  deleteCourseUserInfo(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteCourseUserInfoMutationVariables,
  APITypes.DeleteCourseUserInfoMutation
>;
export const createCourseResource = /* GraphQL */ `mutation CreateCourseResource(
  $input: CreateCourseResourceInput!
  $condition: ModelCourseResourceConditionInput
) {
  createCourseResource(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.CreateCourseResourceMutationVariables,
  APITypes.CreateCourseResourceMutation
>;
export const updateCourseResource = /* GraphQL */ `mutation UpdateCourseResource(
  $input: UpdateCourseResourceInput!
  $condition: ModelCourseResourceConditionInput
) {
  updateCourseResource(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.UpdateCourseResourceMutationVariables,
  APITypes.UpdateCourseResourceMutation
>;
export const deleteCourseResource = /* GraphQL */ `mutation DeleteCourseResource(
  $input: DeleteCourseResourceInput!
  $condition: ModelCourseResourceConditionInput
) {
  deleteCourseResource(input: $input, condition: $condition) {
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
` as GeneratedMutation<
  APITypes.DeleteCourseResourceMutationVariables,
  APITypes.DeleteCourseResourceMutation
>;
export const createSystemSetting = /* GraphQL */ `mutation CreateSystemSetting(
  $input: CreateSystemSettingInput!
  $condition: ModelSystemSettingConditionInput
) {
  createSystemSetting(input: $input, condition: $condition) {
    id
    value
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.CreateSystemSettingMutationVariables,
  APITypes.CreateSystemSettingMutation
>;
export const updateSystemSetting = /* GraphQL */ `mutation UpdateSystemSetting(
  $input: UpdateSystemSettingInput!
  $condition: ModelSystemSettingConditionInput
) {
  updateSystemSetting(input: $input, condition: $condition) {
    id
    value
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.UpdateSystemSettingMutationVariables,
  APITypes.UpdateSystemSettingMutation
>;
export const deleteSystemSetting = /* GraphQL */ `mutation DeleteSystemSetting(
  $input: DeleteSystemSettingInput!
  $condition: ModelSystemSettingConditionInput
) {
  deleteSystemSetting(input: $input, condition: $condition) {
    id
    value
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedMutation<
  APITypes.DeleteSystemSettingMutationVariables,
  APITypes.DeleteSystemSettingMutation
>;
