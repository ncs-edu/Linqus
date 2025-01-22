"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useCourseResource } from "./hook";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "courses/[groupId]/[courseId]/index" });
    const router = useRouter();

    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const firstData = useMemo(() => {
        if (!courseResource.query.isFetched || !courseResource.query.data || courseResource.query.data.length === 0) {
            return null;
        }

        const sortedData = courseResource.query.data.toSorted((a, b) => a.no.localeCompare(b.no));
        return sortedData[0];
    }, [courseResource.query.isFetched, courseResource.query.data]);
    if (!!firstData) {
        router.replace(`/courses/${group?.id}/${course?.id}/${firstData.id}`);
    }

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/courses">{t("courses", "講座")}</Link>
                <Link href={`/courses/${group?.id}`}>{group?.name}</Link>
                <Typography>{course?.name}</Typography>
            </MiraCalBreadcrumbs>
            <Box>
                {courseResource.query.isLoading && (
                    <p>loading...</p>
                )}
                {courseResource.query.isFetched && !firstData && (
                    <p>{t("noData", "データがありません")}</p>
                )}
            </Box>
        </>
    );
}
