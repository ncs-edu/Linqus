/* tslint:disable */
/* eslint-disable */
//  This file was automatically generated and should not be edited.

export type CreateExtraUserInfoInput = {
  id?: string | null,
  supplementCategory?: string | null,
  supplement?: string | null,
};

export type ModelExtraUserInfoConditionInput = {
  supplementCategory?: ModelStringInput | null,
  supplement?: ModelStringInput | null,
  and?: Array< ModelExtraUserInfoConditionInput | null > | null,
  or?: Array< ModelExtraUserInfoConditionInput | null > | null,
  not?: ModelExtraUserInfoConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export enum ModelAttributeTypes {
  binary = "binary",
  binarySet = "binarySet",
  bool = "bool",
  list = "list",
  map = "map",
  number = "number",
  numberSet = "numberSet",
  string = "string",
  stringSet = "stringSet",
  _null = "_null",
}


export type ModelSizeInput = {
  ne?: number | null,
  eq?: number | null,
  le?: number | null,
  lt?: number | null,
  ge?: number | null,
  gt?: number | null,
  between?: Array< number | null > | null,
};

export type ExtraUserInfo = {
  __typename: "ExtraUserInfo",
  id: string,
  supplementCategory?: string | null,
  supplement?: string | null,
  createdAt: string,
  updatedAt: string,
};

export type UpdateExtraUserInfoInput = {
  id: string,
  supplementCategory?: string | null,
  supplement?: string | null,
};

export type DeleteExtraUserInfoInput = {
  id: string,
};

export type CreateCourseGroupInput = {
  id?: string | null,
  name: string,
};

export type ModelCourseGroupConditionInput = {
  name?: ModelStringInput | null,
  and?: Array< ModelCourseGroupConditionInput | null > | null,
  or?: Array< ModelCourseGroupConditionInput | null > | null,
  not?: ModelCourseGroupConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CourseGroup = {
  __typename: "CourseGroup",
  id: string,
  name: string,
  createdAt: string,
  updatedAt: string,
};

export type UpdateCourseGroupInput = {
  id: string,
  name?: string | null,
};

export type DeleteCourseGroupInput = {
  id: string,
};

export type CreateCourseInput = {
  id?: string | null,
  name: string,
  groupId: string,
};

export type ModelCourseConditionInput = {
  name?: ModelStringInput | null,
  groupId?: ModelStringInput | null,
  and?: Array< ModelCourseConditionInput | null > | null,
  or?: Array< ModelCourseConditionInput | null > | null,
  not?: ModelCourseConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type Course = {
  __typename: "Course",
  id: string,
  name: string,
  groupId: string,
  createdAt: string,
  updatedAt: string,
};

export type UpdateCourseInput = {
  id: string,
  name?: string | null,
  groupId?: string | null,
};

export type DeleteCourseInput = {
  id: string,
};

export type CreateCourseUserInfoInput = {
  id?: string | null,
  userId: string,
  courseId: string,
  beginDate?: string | null,
  endDate?: string | null,
};

export type ModelCourseUserInfoConditionInput = {
  userId?: ModelIDInput | null,
  courseId?: ModelIDInput | null,
  beginDate?: ModelStringInput | null,
  endDate?: ModelStringInput | null,
  and?: Array< ModelCourseUserInfoConditionInput | null > | null,
  or?: Array< ModelCourseUserInfoConditionInput | null > | null,
  not?: ModelCourseUserInfoConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type ModelIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  attributeExists?: boolean | null,
  attributeType?: ModelAttributeTypes | null,
  size?: ModelSizeInput | null,
};

export type CourseUserInfo = {
  __typename: "CourseUserInfo",
  id: string,
  userId: string,
  courseId: string,
  beginDate?: string | null,
  endDate?: string | null,
  createdAt: string,
  updatedAt: string,
};

export type UpdateCourseUserInfoInput = {
  id: string,
  userId?: string | null,
  courseId?: string | null,
  beginDate?: string | null,
  endDate?: string | null,
};

export type DeleteCourseUserInfoInput = {
  id: string,
};

export type CreateCourseResourceInput = {
  id?: string | null,
  courseId: string,
  name: string,
  no: string,
  textPath?: string | null,
  exercisePath?: string | null,
  sampleCodePath?: string | null,
  videoPath?: string | null,
};

export type ModelCourseResourceConditionInput = {
  courseId?: ModelIDInput | null,
  name?: ModelStringInput | null,
  no?: ModelStringInput | null,
  textPath?: ModelStringInput | null,
  exercisePath?: ModelStringInput | null,
  sampleCodePath?: ModelStringInput | null,
  videoPath?: ModelStringInput | null,
  and?: Array< ModelCourseResourceConditionInput | null > | null,
  or?: Array< ModelCourseResourceConditionInput | null > | null,
  not?: ModelCourseResourceConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type CourseResource = {
  __typename: "CourseResource",
  id: string,
  courseId: string,
  name: string,
  no: string,
  textPath?: string | null,
  exercisePath?: string | null,
  sampleCodePath?: string | null,
  videoPath?: string | null,
  createdAt: string,
  updatedAt: string,
};

export type UpdateCourseResourceInput = {
  id: string,
  courseId?: string | null,
  name?: string | null,
  no?: string | null,
  textPath?: string | null,
  exercisePath?: string | null,
  sampleCodePath?: string | null,
  videoPath?: string | null,
};

export type DeleteCourseResourceInput = {
  id: string,
};

export type CreateSystemSettingInput = {
  id?: string | null,
  value: string,
};

export type ModelSystemSettingConditionInput = {
  value?: ModelStringInput | null,
  and?: Array< ModelSystemSettingConditionInput | null > | null,
  or?: Array< ModelSystemSettingConditionInput | null > | null,
  not?: ModelSystemSettingConditionInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
};

export type SystemSetting = {
  __typename: "SystemSetting",
  id: string,
  value: string,
  createdAt: string,
  updatedAt: string,
};

export type UpdateSystemSettingInput = {
  id: string,
  value?: string | null,
};

export type DeleteSystemSettingInput = {
  id: string,
};

export type ModelExtraUserInfoFilterInput = {
  id?: ModelIDInput | null,
  supplementCategory?: ModelStringInput | null,
  supplement?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelExtraUserInfoFilterInput | null > | null,
  or?: Array< ModelExtraUserInfoFilterInput | null > | null,
  not?: ModelExtraUserInfoFilterInput | null,
};

export type ModelExtraUserInfoConnection = {
  __typename: "ModelExtraUserInfoConnection",
  items:  Array<ExtraUserInfo | null >,
  nextToken?: string | null,
};

export type ModelCourseGroupFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelCourseGroupFilterInput | null > | null,
  or?: Array< ModelCourseGroupFilterInput | null > | null,
  not?: ModelCourseGroupFilterInput | null,
};

export type ModelCourseGroupConnection = {
  __typename: "ModelCourseGroupConnection",
  items:  Array<CourseGroup | null >,
  nextToken?: string | null,
};

export type ModelCourseFilterInput = {
  id?: ModelIDInput | null,
  name?: ModelStringInput | null,
  groupId?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelCourseFilterInput | null > | null,
  or?: Array< ModelCourseFilterInput | null > | null,
  not?: ModelCourseFilterInput | null,
};

export type ModelCourseConnection = {
  __typename: "ModelCourseConnection",
  items:  Array<Course | null >,
  nextToken?: string | null,
};

export type ModelCourseUserInfoFilterInput = {
  id?: ModelIDInput | null,
  userId?: ModelIDInput | null,
  courseId?: ModelIDInput | null,
  beginDate?: ModelStringInput | null,
  endDate?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelCourseUserInfoFilterInput | null > | null,
  or?: Array< ModelCourseUserInfoFilterInput | null > | null,
  not?: ModelCourseUserInfoFilterInput | null,
};

export type ModelCourseUserInfoConnection = {
  __typename: "ModelCourseUserInfoConnection",
  items:  Array<CourseUserInfo | null >,
  nextToken?: string | null,
};

export type ModelIDKeyConditionInput = {
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
};

export enum ModelSortDirection {
  ASC = "ASC",
  DESC = "DESC",
}


export type ModelCourseResourceFilterInput = {
  id?: ModelIDInput | null,
  courseId?: ModelIDInput | null,
  name?: ModelStringInput | null,
  no?: ModelStringInput | null,
  textPath?: ModelStringInput | null,
  exercisePath?: ModelStringInput | null,
  sampleCodePath?: ModelStringInput | null,
  videoPath?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelCourseResourceFilterInput | null > | null,
  or?: Array< ModelCourseResourceFilterInput | null > | null,
  not?: ModelCourseResourceFilterInput | null,
};

export type ModelCourseResourceConnection = {
  __typename: "ModelCourseResourceConnection",
  items:  Array<CourseResource | null >,
  nextToken?: string | null,
};

export type ModelSystemSettingFilterInput = {
  id?: ModelIDInput | null,
  value?: ModelStringInput | null,
  createdAt?: ModelStringInput | null,
  updatedAt?: ModelStringInput | null,
  and?: Array< ModelSystemSettingFilterInput | null > | null,
  or?: Array< ModelSystemSettingFilterInput | null > | null,
  not?: ModelSystemSettingFilterInput | null,
};

export type ModelSystemSettingConnection = {
  __typename: "ModelSystemSettingConnection",
  items:  Array<SystemSetting | null >,
  nextToken?: string | null,
};

export type ModelSubscriptionExtraUserInfoFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  supplementCategory?: ModelSubscriptionStringInput | null,
  supplement?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionExtraUserInfoFilterInput | null > | null,
  or?: Array< ModelSubscriptionExtraUserInfoFilterInput | null > | null,
};

export type ModelSubscriptionIDInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionStringInput = {
  ne?: string | null,
  eq?: string | null,
  le?: string | null,
  lt?: string | null,
  ge?: string | null,
  gt?: string | null,
  contains?: string | null,
  notContains?: string | null,
  between?: Array< string | null > | null,
  beginsWith?: string | null,
  in?: Array< string | null > | null,
  notIn?: Array< string | null > | null,
};

export type ModelSubscriptionCourseGroupFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionCourseGroupFilterInput | null > | null,
  or?: Array< ModelSubscriptionCourseGroupFilterInput | null > | null,
};

export type ModelSubscriptionCourseFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  groupId?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionCourseFilterInput | null > | null,
  or?: Array< ModelSubscriptionCourseFilterInput | null > | null,
};

export type ModelSubscriptionCourseUserInfoFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  userId?: ModelSubscriptionIDInput | null,
  courseId?: ModelSubscriptionIDInput | null,
  beginDate?: ModelSubscriptionStringInput | null,
  endDate?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionCourseUserInfoFilterInput | null > | null,
  or?: Array< ModelSubscriptionCourseUserInfoFilterInput | null > | null,
};

export type ModelSubscriptionCourseResourceFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  courseId?: ModelSubscriptionIDInput | null,
  name?: ModelSubscriptionStringInput | null,
  no?: ModelSubscriptionStringInput | null,
  textPath?: ModelSubscriptionStringInput | null,
  exercisePath?: ModelSubscriptionStringInput | null,
  sampleCodePath?: ModelSubscriptionStringInput | null,
  videoPath?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionCourseResourceFilterInput | null > | null,
  or?: Array< ModelSubscriptionCourseResourceFilterInput | null > | null,
};

export type ModelSubscriptionSystemSettingFilterInput = {
  id?: ModelSubscriptionIDInput | null,
  value?: ModelSubscriptionStringInput | null,
  createdAt?: ModelSubscriptionStringInput | null,
  updatedAt?: ModelSubscriptionStringInput | null,
  and?: Array< ModelSubscriptionSystemSettingFilterInput | null > | null,
  or?: Array< ModelSubscriptionSystemSettingFilterInput | null > | null,
};

export type CreateExtraUserInfoMutationVariables = {
  input: CreateExtraUserInfoInput,
  condition?: ModelExtraUserInfoConditionInput | null,
};

export type CreateExtraUserInfoMutation = {
  createExtraUserInfo?:  {
    __typename: "ExtraUserInfo",
    id: string,
    supplementCategory?: string | null,
    supplement?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateExtraUserInfoMutationVariables = {
  input: UpdateExtraUserInfoInput,
  condition?: ModelExtraUserInfoConditionInput | null,
};

export type UpdateExtraUserInfoMutation = {
  updateExtraUserInfo?:  {
    __typename: "ExtraUserInfo",
    id: string,
    supplementCategory?: string | null,
    supplement?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteExtraUserInfoMutationVariables = {
  input: DeleteExtraUserInfoInput,
  condition?: ModelExtraUserInfoConditionInput | null,
};

export type DeleteExtraUserInfoMutation = {
  deleteExtraUserInfo?:  {
    __typename: "ExtraUserInfo",
    id: string,
    supplementCategory?: string | null,
    supplement?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateCourseGroupMutationVariables = {
  input: CreateCourseGroupInput,
  condition?: ModelCourseGroupConditionInput | null,
};

export type CreateCourseGroupMutation = {
  createCourseGroup?:  {
    __typename: "CourseGroup",
    id: string,
    name: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateCourseGroupMutationVariables = {
  input: UpdateCourseGroupInput,
  condition?: ModelCourseGroupConditionInput | null,
};

export type UpdateCourseGroupMutation = {
  updateCourseGroup?:  {
    __typename: "CourseGroup",
    id: string,
    name: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteCourseGroupMutationVariables = {
  input: DeleteCourseGroupInput,
  condition?: ModelCourseGroupConditionInput | null,
};

export type DeleteCourseGroupMutation = {
  deleteCourseGroup?:  {
    __typename: "CourseGroup",
    id: string,
    name: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateCourseMutationVariables = {
  input: CreateCourseInput,
  condition?: ModelCourseConditionInput | null,
};

export type CreateCourseMutation = {
  createCourse?:  {
    __typename: "Course",
    id: string,
    name: string,
    groupId: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateCourseMutationVariables = {
  input: UpdateCourseInput,
  condition?: ModelCourseConditionInput | null,
};

export type UpdateCourseMutation = {
  updateCourse?:  {
    __typename: "Course",
    id: string,
    name: string,
    groupId: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteCourseMutationVariables = {
  input: DeleteCourseInput,
  condition?: ModelCourseConditionInput | null,
};

export type DeleteCourseMutation = {
  deleteCourse?:  {
    __typename: "Course",
    id: string,
    name: string,
    groupId: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateCourseUserInfoMutationVariables = {
  input: CreateCourseUserInfoInput,
  condition?: ModelCourseUserInfoConditionInput | null,
};

export type CreateCourseUserInfoMutation = {
  createCourseUserInfo?:  {
    __typename: "CourseUserInfo",
    id: string,
    userId: string,
    courseId: string,
    beginDate?: string | null,
    endDate?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateCourseUserInfoMutationVariables = {
  input: UpdateCourseUserInfoInput,
  condition?: ModelCourseUserInfoConditionInput | null,
};

export type UpdateCourseUserInfoMutation = {
  updateCourseUserInfo?:  {
    __typename: "CourseUserInfo",
    id: string,
    userId: string,
    courseId: string,
    beginDate?: string | null,
    endDate?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteCourseUserInfoMutationVariables = {
  input: DeleteCourseUserInfoInput,
  condition?: ModelCourseUserInfoConditionInput | null,
};

export type DeleteCourseUserInfoMutation = {
  deleteCourseUserInfo?:  {
    __typename: "CourseUserInfo",
    id: string,
    userId: string,
    courseId: string,
    beginDate?: string | null,
    endDate?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateCourseResourceMutationVariables = {
  input: CreateCourseResourceInput,
  condition?: ModelCourseResourceConditionInput | null,
};

export type CreateCourseResourceMutation = {
  createCourseResource?:  {
    __typename: "CourseResource",
    id: string,
    courseId: string,
    name: string,
    no: string,
    textPath?: string | null,
    exercisePath?: string | null,
    sampleCodePath?: string | null,
    videoPath?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateCourseResourceMutationVariables = {
  input: UpdateCourseResourceInput,
  condition?: ModelCourseResourceConditionInput | null,
};

export type UpdateCourseResourceMutation = {
  updateCourseResource?:  {
    __typename: "CourseResource",
    id: string,
    courseId: string,
    name: string,
    no: string,
    textPath?: string | null,
    exercisePath?: string | null,
    sampleCodePath?: string | null,
    videoPath?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteCourseResourceMutationVariables = {
  input: DeleteCourseResourceInput,
  condition?: ModelCourseResourceConditionInput | null,
};

export type DeleteCourseResourceMutation = {
  deleteCourseResource?:  {
    __typename: "CourseResource",
    id: string,
    courseId: string,
    name: string,
    no: string,
    textPath?: string | null,
    exercisePath?: string | null,
    sampleCodePath?: string | null,
    videoPath?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type CreateSystemSettingMutationVariables = {
  input: CreateSystemSettingInput,
  condition?: ModelSystemSettingConditionInput | null,
};

export type CreateSystemSettingMutation = {
  createSystemSetting?:  {
    __typename: "SystemSetting",
    id: string,
    value: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type UpdateSystemSettingMutationVariables = {
  input: UpdateSystemSettingInput,
  condition?: ModelSystemSettingConditionInput | null,
};

export type UpdateSystemSettingMutation = {
  updateSystemSetting?:  {
    __typename: "SystemSetting",
    id: string,
    value: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type DeleteSystemSettingMutationVariables = {
  input: DeleteSystemSettingInput,
  condition?: ModelSystemSettingConditionInput | null,
};

export type DeleteSystemSettingMutation = {
  deleteSystemSetting?:  {
    __typename: "SystemSetting",
    id: string,
    value: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type GetResourceURLQueryVariables = {
  filePath: string,
};

export type GetResourceURLQuery = {
  getResourceURL?: string | null,
};

export type GetExtraUserInfoQueryVariables = {
  id: string,
};

export type GetExtraUserInfoQuery = {
  getExtraUserInfo?:  {
    __typename: "ExtraUserInfo",
    id: string,
    supplementCategory?: string | null,
    supplement?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListExtraUserInfosQueryVariables = {
  filter?: ModelExtraUserInfoFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListExtraUserInfosQuery = {
  listExtraUserInfos?:  {
    __typename: "ModelExtraUserInfoConnection",
    items:  Array< {
      __typename: "ExtraUserInfo",
      id: string,
      supplementCategory?: string | null,
      supplement?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetCourseGroupQueryVariables = {
  id: string,
};

export type GetCourseGroupQuery = {
  getCourseGroup?:  {
    __typename: "CourseGroup",
    id: string,
    name: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListCourseGroupsQueryVariables = {
  filter?: ModelCourseGroupFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListCourseGroupsQuery = {
  listCourseGroups?:  {
    __typename: "ModelCourseGroupConnection",
    items:  Array< {
      __typename: "CourseGroup",
      id: string,
      name: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetCourseQueryVariables = {
  id: string,
};

export type GetCourseQuery = {
  getCourse?:  {
    __typename: "Course",
    id: string,
    name: string,
    groupId: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListCoursesQueryVariables = {
  filter?: ModelCourseFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListCoursesQuery = {
  listCourses?:  {
    __typename: "ModelCourseConnection",
    items:  Array< {
      __typename: "Course",
      id: string,
      name: string,
      groupId: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetCourseUserInfoQueryVariables = {
  id: string,
};

export type GetCourseUserInfoQuery = {
  getCourseUserInfo?:  {
    __typename: "CourseUserInfo",
    id: string,
    userId: string,
    courseId: string,
    beginDate?: string | null,
    endDate?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListCourseUserInfosQueryVariables = {
  filter?: ModelCourseUserInfoFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListCourseUserInfosQuery = {
  listCourseUserInfos?:  {
    __typename: "ModelCourseUserInfoConnection",
    items:  Array< {
      __typename: "CourseUserInfo",
      id: string,
      userId: string,
      courseId: string,
      beginDate?: string | null,
      endDate?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type CourseUserInfosByUserIdAndCourseIdQueryVariables = {
  userId: string,
  courseId?: ModelIDKeyConditionInput | null,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelCourseUserInfoFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type CourseUserInfosByUserIdAndCourseIdQuery = {
  courseUserInfosByUserIdAndCourseId?:  {
    __typename: "ModelCourseUserInfoConnection",
    items:  Array< {
      __typename: "CourseUserInfo",
      id: string,
      userId: string,
      courseId: string,
      beginDate?: string | null,
      endDate?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type CourseUserInfosByCourseIdQueryVariables = {
  courseId: string,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelCourseUserInfoFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type CourseUserInfosByCourseIdQuery = {
  courseUserInfosByCourseId?:  {
    __typename: "ModelCourseUserInfoConnection",
    items:  Array< {
      __typename: "CourseUserInfo",
      id: string,
      userId: string,
      courseId: string,
      beginDate?: string | null,
      endDate?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetCourseResourceQueryVariables = {
  id: string,
};

export type GetCourseResourceQuery = {
  getCourseResource?:  {
    __typename: "CourseResource",
    id: string,
    courseId: string,
    name: string,
    no: string,
    textPath?: string | null,
    exercisePath?: string | null,
    sampleCodePath?: string | null,
    videoPath?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListCourseResourcesQueryVariables = {
  filter?: ModelCourseResourceFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListCourseResourcesQuery = {
  listCourseResources?:  {
    __typename: "ModelCourseResourceConnection",
    items:  Array< {
      __typename: "CourseResource",
      id: string,
      courseId: string,
      name: string,
      no: string,
      textPath?: string | null,
      exercisePath?: string | null,
      sampleCodePath?: string | null,
      videoPath?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type CourseResourcesByCourseIdQueryVariables = {
  courseId: string,
  sortDirection?: ModelSortDirection | null,
  filter?: ModelCourseResourceFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type CourseResourcesByCourseIdQuery = {
  courseResourcesByCourseId?:  {
    __typename: "ModelCourseResourceConnection",
    items:  Array< {
      __typename: "CourseResource",
      id: string,
      courseId: string,
      name: string,
      no: string,
      textPath?: string | null,
      exercisePath?: string | null,
      sampleCodePath?: string | null,
      videoPath?: string | null,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type GetSystemSettingQueryVariables = {
  id: string,
};

export type GetSystemSettingQuery = {
  getSystemSetting?:  {
    __typename: "SystemSetting",
    id: string,
    value: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type ListSystemSettingsQueryVariables = {
  filter?: ModelSystemSettingFilterInput | null,
  limit?: number | null,
  nextToken?: string | null,
};

export type ListSystemSettingsQuery = {
  listSystemSettings?:  {
    __typename: "ModelSystemSettingConnection",
    items:  Array< {
      __typename: "SystemSetting",
      id: string,
      value: string,
      createdAt: string,
      updatedAt: string,
    } | null >,
    nextToken?: string | null,
  } | null,
};

export type OnCreateExtraUserInfoSubscriptionVariables = {
  filter?: ModelSubscriptionExtraUserInfoFilterInput | null,
};

export type OnCreateExtraUserInfoSubscription = {
  onCreateExtraUserInfo?:  {
    __typename: "ExtraUserInfo",
    id: string,
    supplementCategory?: string | null,
    supplement?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateExtraUserInfoSubscriptionVariables = {
  filter?: ModelSubscriptionExtraUserInfoFilterInput | null,
};

export type OnUpdateExtraUserInfoSubscription = {
  onUpdateExtraUserInfo?:  {
    __typename: "ExtraUserInfo",
    id: string,
    supplementCategory?: string | null,
    supplement?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteExtraUserInfoSubscriptionVariables = {
  filter?: ModelSubscriptionExtraUserInfoFilterInput | null,
};

export type OnDeleteExtraUserInfoSubscription = {
  onDeleteExtraUserInfo?:  {
    __typename: "ExtraUserInfo",
    id: string,
    supplementCategory?: string | null,
    supplement?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateCourseGroupSubscriptionVariables = {
  filter?: ModelSubscriptionCourseGroupFilterInput | null,
};

export type OnCreateCourseGroupSubscription = {
  onCreateCourseGroup?:  {
    __typename: "CourseGroup",
    id: string,
    name: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateCourseGroupSubscriptionVariables = {
  filter?: ModelSubscriptionCourseGroupFilterInput | null,
};

export type OnUpdateCourseGroupSubscription = {
  onUpdateCourseGroup?:  {
    __typename: "CourseGroup",
    id: string,
    name: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteCourseGroupSubscriptionVariables = {
  filter?: ModelSubscriptionCourseGroupFilterInput | null,
};

export type OnDeleteCourseGroupSubscription = {
  onDeleteCourseGroup?:  {
    __typename: "CourseGroup",
    id: string,
    name: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateCourseSubscriptionVariables = {
  filter?: ModelSubscriptionCourseFilterInput | null,
};

export type OnCreateCourseSubscription = {
  onCreateCourse?:  {
    __typename: "Course",
    id: string,
    name: string,
    groupId: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateCourseSubscriptionVariables = {
  filter?: ModelSubscriptionCourseFilterInput | null,
};

export type OnUpdateCourseSubscription = {
  onUpdateCourse?:  {
    __typename: "Course",
    id: string,
    name: string,
    groupId: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteCourseSubscriptionVariables = {
  filter?: ModelSubscriptionCourseFilterInput | null,
};

export type OnDeleteCourseSubscription = {
  onDeleteCourse?:  {
    __typename: "Course",
    id: string,
    name: string,
    groupId: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateCourseUserInfoSubscriptionVariables = {
  filter?: ModelSubscriptionCourseUserInfoFilterInput | null,
};

export type OnCreateCourseUserInfoSubscription = {
  onCreateCourseUserInfo?:  {
    __typename: "CourseUserInfo",
    id: string,
    userId: string,
    courseId: string,
    beginDate?: string | null,
    endDate?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateCourseUserInfoSubscriptionVariables = {
  filter?: ModelSubscriptionCourseUserInfoFilterInput | null,
};

export type OnUpdateCourseUserInfoSubscription = {
  onUpdateCourseUserInfo?:  {
    __typename: "CourseUserInfo",
    id: string,
    userId: string,
    courseId: string,
    beginDate?: string | null,
    endDate?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteCourseUserInfoSubscriptionVariables = {
  filter?: ModelSubscriptionCourseUserInfoFilterInput | null,
};

export type OnDeleteCourseUserInfoSubscription = {
  onDeleteCourseUserInfo?:  {
    __typename: "CourseUserInfo",
    id: string,
    userId: string,
    courseId: string,
    beginDate?: string | null,
    endDate?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateCourseResourceSubscriptionVariables = {
  filter?: ModelSubscriptionCourseResourceFilterInput | null,
};

export type OnCreateCourseResourceSubscription = {
  onCreateCourseResource?:  {
    __typename: "CourseResource",
    id: string,
    courseId: string,
    name: string,
    no: string,
    textPath?: string | null,
    exercisePath?: string | null,
    sampleCodePath?: string | null,
    videoPath?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateCourseResourceSubscriptionVariables = {
  filter?: ModelSubscriptionCourseResourceFilterInput | null,
};

export type OnUpdateCourseResourceSubscription = {
  onUpdateCourseResource?:  {
    __typename: "CourseResource",
    id: string,
    courseId: string,
    name: string,
    no: string,
    textPath?: string | null,
    exercisePath?: string | null,
    sampleCodePath?: string | null,
    videoPath?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteCourseResourceSubscriptionVariables = {
  filter?: ModelSubscriptionCourseResourceFilterInput | null,
};

export type OnDeleteCourseResourceSubscription = {
  onDeleteCourseResource?:  {
    __typename: "CourseResource",
    id: string,
    courseId: string,
    name: string,
    no: string,
    textPath?: string | null,
    exercisePath?: string | null,
    sampleCodePath?: string | null,
    videoPath?: string | null,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnCreateSystemSettingSubscriptionVariables = {
  filter?: ModelSubscriptionSystemSettingFilterInput | null,
};

export type OnCreateSystemSettingSubscription = {
  onCreateSystemSetting?:  {
    __typename: "SystemSetting",
    id: string,
    value: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnUpdateSystemSettingSubscriptionVariables = {
  filter?: ModelSubscriptionSystemSettingFilterInput | null,
};

export type OnUpdateSystemSettingSubscription = {
  onUpdateSystemSetting?:  {
    __typename: "SystemSetting",
    id: string,
    value: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};

export type OnDeleteSystemSettingSubscriptionVariables = {
  filter?: ModelSubscriptionSystemSettingFilterInput | null,
};

export type OnDeleteSystemSettingSubscription = {
  onDeleteSystemSetting?:  {
    __typename: "SystemSetting",
    id: string,
    value: string,
    createdAt: string,
    updatedAt: string,
  } | null,
};
