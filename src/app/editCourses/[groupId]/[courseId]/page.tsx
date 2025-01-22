"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useCourseResource } from "./hook";
import EditTextTable from "./EditTextTable";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/index" });

    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/editCourses">{t("editCourses", "講座編集")}</Link>
                <Link href={`/editCourses/${group?.id}`}>{group?.name}</Link>
                <Typography>{course?.name}</Typography>
            </MiraCalBreadcrumbs>
            <Box>
                {courseResource.query.isLoading && (
                    <p>loading...</p>
                )}
                {courseResource.query.isFetched && (
                    <EditTextTable />
                )}
            </Box>
        </>
    );
}
