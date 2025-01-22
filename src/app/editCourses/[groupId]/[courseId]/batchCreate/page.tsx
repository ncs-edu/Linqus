"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useUpdatedAt } from "@/hooks/ui";
import { useCourseResource } from "../hook";
import BatchCreateForm from "./BatchCreateForm";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/batchCreate/index" });

    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const groupId = group?.id ?? "";
    const courseId = course?.id ?? "";
    const data = useMemo(() => courseResource.query.data ?? [], [courseResource.query.data]);

    const [updatedAt, update] = useUpdatedAt("files");

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/editCourses">{t("editCourses", "講座編集")}</Link>
                <Link href={`/editCourses/${groupId}`}>{group?.name}</Link>
                <Link href={`/editCourses/${groupId}/${courseId}`}>{course?.name}</Link>
                <Typography>{t("batchCreate", "一括作成")}</Typography>
            </MiraCalBreadcrumbs>
            <Box>
                {courseResource.query.isLoading && (
                    <p>loading...</p>
                )}
                {courseResource.query.isFetched && (
                    <BatchCreateForm key={updatedAt} update={update} data={data} />
                )}
            </Box>
        </>
    );
}
