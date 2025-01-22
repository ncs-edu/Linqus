"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useStorageFileForUsers } from "@/hooks/storage";
import { useContentsHeight } from "@/hooks/ui";
import { useCourseResource } from "../../hook";
import CourseResourceTab from "../CourseResourceTab";
import { CourseResourceContent } from "../CourseResourceContent";

export default function Page({ params }: { params: { resourceId: string }}) {
    const { t } = useTranslation("translation", { keyPrefix: "courses/[groupId]/[courseId]/[resourceId]/sampleCode/index" });

    const id = decodeURIComponent(params.resourceId);
    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const data = useMemo(() => courseResource.query.data?.find(x => x.id === id), [courseResource.query.data, id]);
    const fileQuery = useStorageFileForUsers(data?.sampleCodePath);
    const fileURL = useMemo(() => encodeURIComponent(fileQuery.data ?? ""), [fileQuery.data]);
    const viewerURL = `/pdfjs-legacy/web/viewer.html?file=${fileURL}#pagemode=none`;
    const { contentsHeight, elementRef } = useContentsHeight();

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/courses">{t("courses", "講座")}</Link>
                <Link href={`/courses/${group?.id}`}>{group?.name}</Link>
                <Link href={`/courses/${group?.id}/${course?.id}`}>{course?.name}</Link>
                <Typography>{data?.name}</Typography>
            </MiraCalBreadcrumbs>
            {(!courseResource.query.isFetched || !data) ? (
                <p>Loading...</p>
            ) : (
                <>
                    {!!data?.sampleCodePath && (
                        <CourseResourceContent resourceTypePath="/sampleCode" filterFunc={x => !!x.sampleCodePath}>
                            <Box ref={elementRef}>
                                <CourseResourceTab data={data} />
                            </Box>
                            <Box sx={{ ml: { xs: -1, sm: 0 }, mr: { xs: -1, sm: 0 } }}>
                                <iframe src={viewerURL} width="100%" height={contentsHeight - 10} />
                            </Box>
                        </CourseResourceContent>
                    )}
                </>
            )}
        </>
    );
}
