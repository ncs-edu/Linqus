"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Card, CardContent, Toolbar, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useListQueries } from "../hook";

export default function Page({ params }: { params: { groupId: string } }) {
    const { t } = useTranslation("translation", { keyPrefix: "courses/[groupId]/index" });

    const groupId = decodeURIComponent(params.groupId);
    const queries = useListQueries();
    const authState = queries.authState;
    const group = useMemo(() => (queries.queryCourseGroups.data ?? []).find(x => x.id === groupId), [queries.queryCourseGroups.data, groupId]);
    const courses = useMemo(() => {
        return (queries.queryCourses.data ?? [])
                    .filter(x => x.groupId === groupId)
                    .filter(x => authState.groups?.admins || queries.courseIdSet.has(x.id))
                    .toSorted((a, b) => a.name.localeCompare(b.name));
    }, [queries.queryCourses.data, groupId, queries.courseIdSet, authState.groups?.admins]);

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/courses">{t("courses", "講座")}</Link>
                <Typography>{group?.name}</Typography>
            </MiraCalBreadcrumbs>
            <Box>
                <Toolbar variant="dense" sx={{ pt: 2 }}>
                    <Typography variant="h5" flexGrow={1}>{group?.name}</Typography>
                </Toolbar>
            </Box>
            <Box display="flex" flexDirection="row" flexWrap="wrap" gap={2} pt={2}>
                {courses.map(course => (
                    <Link key={course.id} href={`/courses/${group?.id}/${course.id}`}>
                        <Card>
                            <CardContent>
                                <Typography>{course.name}</Typography>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </Box>
        </>
    );
}
