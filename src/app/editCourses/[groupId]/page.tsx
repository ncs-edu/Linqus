"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Card, CardContent, Toolbar, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useListQueries } from "../hook";

export default function Page({ params }: { params: { groupId: string } }) {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/index" });

    const groupId = decodeURIComponent(params.groupId);
    const queries = useListQueries();
    const group = useMemo(() => (queries.queryCourseGroups.data ?? []).find(x => x.id === groupId), [queries.queryCourseGroups.data, groupId]);
    const courses = useMemo(() => (queries.queryCourses.data ?? []).filter(x => x.groupId === groupId).toSorted((a, b) => a.name.localeCompare(b.name)), [queries.queryCourses.data, groupId]);

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/editCourses">{t("editCourses", "講座編集")}</Link>
                <Typography>{group?.name}</Typography>
            </MiraCalBreadcrumbs>
            <Box>
                <Toolbar variant="dense" sx={{ pt: 2 }}>
                    <Typography variant="h5" flexGrow={1}>{group?.name}</Typography>
                </Toolbar>
            </Box>
            <Box display="flex" flexDirection="row" flexWrap="wrap" gap={2} pt={2}>
                {courses.map(course => (
                    <Link key={course.id} href={`/editCourses/${group?.id}/${course.id}`}>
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
