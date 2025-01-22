"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Typography } from "@mui/material";
import { useCourseResource } from "../hook";
import { useUpdatedAt } from "@/hooks/ui";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import CreateCourseResourceForm from "./CreateCourseResourceForm";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/create/index" });

    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const groupId = group?.id ?? "";
    const courseId = course?.id ?? "";
    
    const [updatedAt, update] = useUpdatedAt("form");

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/editCourses">{t("editCourses", "講座編集")}</Link>
                <Link href={`/editCourses/${group?.id}`}>{group?.name}</Link>
                <Link href={`/editCourses/${group?.id}/${course?.id}`}>{course?.name}</Link>
                <Typography>{t("create", "新規作成")}</Typography>
            </MiraCalBreadcrumbs>
            <CreateCourseResourceForm key={updatedAt} update={update} />
        </>
    );
}
