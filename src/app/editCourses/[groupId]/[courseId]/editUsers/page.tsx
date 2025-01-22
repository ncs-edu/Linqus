"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useCourseResource } from "../hook";
import { useCourseUsers } from "./user";
import EditUsersTable from "./EditUsersTable";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/editUsers/index" });

    const editCourseData = useCourseResource();
    const group = editCourseData.group;
    const course = editCourseData.course;
    const groupId = group?.id ?? "";
    const courseId = course?.id ?? "";

    const query = useCourseUsers(courseId);

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/editCourses">{t("editCourses", "講座編集")}</Link>
                <Link href={`/editCourses/${groupId}`}>{group?.name}</Link>
                <Link href={`/editCourses/${groupId}/${courseId}`}>{course?.name}</Link>
                <Typography>{t("editUsers", "講座受講ユーザー")}</Typography>
            </MiraCalBreadcrumbs>
            <Box>
                {query.isLoading && (
                    <p>loading...</p>
                )}
                {query.isFetched && (
                    <EditUsersTable query={query} />
                )}
            </Box>
        </>
    );
}
