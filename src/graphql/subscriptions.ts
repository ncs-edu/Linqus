/* tslint:disable */
/* eslint-disable */
// this is an auto generated file. This will be overwritten

import * as APITypes from "../API";
type GeneratedSubscription<InputType, OutputType> = string & {
  __generatedSubscriptionInput: InputType;
  __generatedSubscriptionOutput: OutputType;
};

export const onCreateExtraUserInfo = /* GraphQL */ `subscription OnCreateExtraUserInfo(
  $filter: ModelSubscriptionExtraUserInfoFilterInput
) {
  onCreateExtraUserInfo(filter: $filter) {
    id
    supplementCategory
    supplement
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateExtraUserInfoSubscriptionVariables,
  APITypes.OnCreateExtraUserInfoSubscription
>;
export const onUpdateExtraUserInfo = /* GraphQL */ `subscription OnUpdateExtraUserInfo(
  $filter: ModelSubscriptionExtraUserInfoFilterInput
) {
  onUpdateExtraUserInfo(filter: $filter) {
    id
    supplementCategory
    supplement
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateExtraUserInfoSubscriptionVariables,
  APITypes.OnUpdateExtraUserInfoSubscription
>;
export const onDeleteExtraUserInfo = /* GraphQL */ `subscription OnDeleteExtraUserInfo(
  $filter: ModelSubscriptionExtraUserInfoFilterInput
) {
  onDeleteExtraUserInfo(filter: $filter) {
    id
    supplementCategory
    supplement
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteExtraUserInfoSubscriptionVariables,
  APITypes.OnDeleteExtraUserInfoSubscription
>;
export const onCreateCourseGroup = /* GraphQL */ `subscription OnCreateCourseGroup(
  $filter: ModelSubscriptionCourseGroupFilterInput
) {
  onCreateCourseGroup(filter: $filter) {
    id
    name
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateCourseGroupSubscriptionVariables,
  APITypes.OnCreateCourseGroupSubscription
>;
export const onUpdateCourseGroup = /* GraphQL */ `subscription OnUpdateCourseGroup(
  $filter: ModelSubscriptionCourseGroupFilterInput
) {
  onUpdateCourseGroup(filter: $filter) {
    id
    name
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateCourseGroupSubscriptionVariables,
  APITypes.OnUpdateCourseGroupSubscription
>;
export const onDeleteCourseGroup = /* GraphQL */ `subscription OnDeleteCourseGroup(
  $filter: ModelSubscriptionCourseGroupFilterInput
) {
  onDeleteCourseGroup(filter: $filter) {
    id
    name
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteCourseGroupSubscriptionVariables,
  APITypes.OnDeleteCourseGroupSubscription
>;
export const onCreateCourse = /* GraphQL */ `subscription OnCreateCourse($filter: ModelSubscriptionCourseFilterInput) {
  onCreateCourse(filter: $filter) {
    id
    name
    groupId
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateCourseSubscriptionVariables,
  APITypes.OnCreateCourseSubscription
>;
export const onUpdateCourse = /* GraphQL */ `subscription OnUpdateCourse($filter: ModelSubscriptionCourseFilterInput) {
  onUpdateCourse(filter: $filter) {
    id
    name
    groupId
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateCourseSubscriptionVariables,
  APITypes.OnUpdateCourseSubscription
>;
export const onDeleteCourse = /* GraphQL */ `subscription OnDeleteCourse($filter: ModelSubscriptionCourseFilterInput) {
  onDeleteCourse(filter: $filter) {
    id
    name
    groupId
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteCourseSubscriptionVariables,
  APITypes.OnDeleteCourseSubscription
>;
export const onCreateCourseUserInfo = /* GraphQL */ `subscription OnCreateCourseUserInfo(
  $filter: ModelSubscriptionCourseUserInfoFilterInput
) {
  onCreateCourseUserInfo(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateCourseUserInfoSubscriptionVariables,
  APITypes.OnCreateCourseUserInfoSubscription
>;
export const onUpdateCourseUserInfo = /* GraphQL */ `subscription OnUpdateCourseUserInfo(
  $filter: ModelSubscriptionCourseUserInfoFilterInput
) {
  onUpdateCourseUserInfo(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateCourseUserInfoSubscriptionVariables,
  APITypes.OnUpdateCourseUserInfoSubscription
>;
export const onDeleteCourseUserInfo = /* GraphQL */ `subscription OnDeleteCourseUserInfo(
  $filter: ModelSubscriptionCourseUserInfoFilterInput
) {
  onDeleteCourseUserInfo(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteCourseUserInfoSubscriptionVariables,
  APITypes.OnDeleteCourseUserInfoSubscription
>;
export const onCreateCourseResource = /* GraphQL */ `subscription OnCreateCourseResource(
  $filter: ModelSubscriptionCourseResourceFilterInput
) {
  onCreateCourseResource(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnCreateCourseResourceSubscriptionVariables,
  APITypes.OnCreateCourseResourceSubscription
>;
export const onUpdateCourseResource = /* GraphQL */ `subscription OnUpdateCourseResource(
  $filter: ModelSubscriptionCourseResourceFilterInput
) {
  onUpdateCourseResource(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnUpdateCourseResourceSubscriptionVariables,
  APITypes.OnUpdateCourseResourceSubscription
>;
export const onDeleteCourseResource = /* GraphQL */ `subscription OnDeleteCourseResource(
  $filter: ModelSubscriptionCourseResourceFilterInput
) {
  onDeleteCourseResource(filter: $filter) {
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
` as GeneratedSubscription<
  APITypes.OnDeleteCourseResourceSubscriptionVariables,
  APITypes.OnDeleteCourseResourceSubscription
>;
export const onCreateSystemSetting = /* GraphQL */ `subscription OnCreateSystemSetting(
  $filter: ModelSubscriptionSystemSettingFilterInput
) {
  onCreateSystemSetting(filter: $filter) {
    id
    value
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnCreateSystemSettingSubscriptionVariables,
  APITypes.OnCreateSystemSettingSubscription
>;
export const onUpdateSystemSetting = /* GraphQL */ `subscription OnUpdateSystemSetting(
  $filter: ModelSubscriptionSystemSettingFilterInput
) {
  onUpdateSystemSetting(filter: $filter) {
    id
    value
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnUpdateSystemSettingSubscriptionVariables,
  APITypes.OnUpdateSystemSettingSubscription
>;
export const onDeleteSystemSetting = /* GraphQL */ `subscription OnDeleteSystemSetting(
  $filter: ModelSubscriptionSystemSettingFilterInput
) {
  onDeleteSystemSetting(filter: $filter) {
    id
    value
    createdAt
    updatedAt
    __typename
  }
}
` as GeneratedSubscription<
  APITypes.OnDeleteSystemSettingSubscriptionVariables,
  APITypes.OnDeleteSystemSettingSubscription
>;
