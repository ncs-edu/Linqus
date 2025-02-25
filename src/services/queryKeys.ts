import { AdminQueriesGroup } from "@/types/user";

export const queryKeys = {
    listAllUsers: ["cognitoUser"] as const,
    listAllUsersInGroup: (groupName: AdminQueriesGroup) => [...queryKeys.listAllUsers, groupName] as const,
    graphqlListAllExtraUserInfos: ["ExtraUserInfo"] as const,
    graphqlListAllSystemSettings: ["SystemSetting"] as const,
    graphqlGetSystemSetting: (id: string) => [...queryKeys.graphqlListAllSystemSettings, id] as const,
    graphqlListAllCourseGroups: ["CourseGroup"] as const,
    graphqlListAllCourses: ["Course"] as const,
    graphqlListAllCourseUserInfo: ["CourseUserInfo"] as const,
    graphqlCourseUserInfosByCourseId: (courseId: string) => [...queryKeys.graphqlListAllCourseUserInfo, "byCourseId", courseId] as const,
    graphqlCourseUserInfosByUserIdAndCourseId: (userId: string, courseId?: string) => [...queryKeys.graphqlListAllCourseUserInfo, "byUserIdAndCourseId", userId, courseId ?? ""] as const,
    graphqlListAllCourseResources: ["CourseResource"] as const,
    graphqlCourseResourcesByCourseId: (courseId: string) => [...queryKeys.graphqlListAllCourseResources, "byCourseId", courseId] as const,
};
