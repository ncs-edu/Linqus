"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useUpdatedAt } from "@/hooks/ui";
import { useCourseResource } from "../hook";
import EditCourseResourceForm from "./EditCourseResourceForm";

export default function Page({ params }: { params: { resourceId: string }}) {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/[resourceId]/index" });

    const id = decodeURIComponent(params.resourceId);
    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const groupId = group?.id ?? "";
    const courseId = course?.id ?? "";
    const data = useMemo(() => courseResource.query.data?.find(x => x.id === id), [courseResource.query.data, id]);

    const [updatedAt, update] = useUpdatedAt("form");

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/editCourses">{t("editCourses", "講座編集")}</Link>
                <Link href={`/editCourses/${group?.id}`}>{group?.name}</Link>
                <Link href={`/editCourses/${group?.id}/${course?.id}`}>{course?.name}</Link>
                <Typography>{data?.id}</Typography>
            </MiraCalBreadcrumbs>
            {!!data ? (
                <EditCourseResourceForm key={updatedAt} update={update} courseResource={data} />
            ) : (
                <p>data not found</p>
            )}
        </>
    );
}
