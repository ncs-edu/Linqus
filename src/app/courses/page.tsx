"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Card, CardContent, Toolbar, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useListQueries } from "./hook";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "courses/index" });

    const queries = useListQueries();
    const authState = queries.authState;

    // 受講している講座の講座分類のid一覧
    const groupIdSet = useMemo(() => {
        const groupIds = (queries.queryCourses.data ?? []).filter(x => authState.groups?.admins || queries.courseIdSet.has(x.id)).map(x => x.groupId);
        return new Set(groupIds);
    }, [queries.queryCourses.data, queries.courseIdSet, authState.groups?.admins]);

    // 受講している講座の講座分類の一覧
    const groups = useMemo(() => {
        return (queries.queryCourseGroups.data ?? []).filter(x => groupIdSet.has(x.id)).toSorted((a, b) => a.name.localeCompare(b.name));
    }, [queries.queryCourseGroups.data, groupIdSet]);

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Typography>{t("courses", "講座")}</Typography>
            </MiraCalBreadcrumbs>
            <Box>
                <Toolbar variant="dense" sx={{ pt: 2 }}>
                    <Typography variant="h5" flexGrow={1}>{t("courses", "講座")}</Typography>
                </Toolbar>
            </Box>
            <Box display="flex" flexDirection="row" flexWrap="wrap" gap={2} pt={2}>
                {groups.map(group => (
                    <Link key={group.id} href={`/courses/${group.id}`}>
                        <Card>
                            <CardContent>
                                <Typography>{group.name}</Typography>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
                {queries.queryCourses.isFetched && queries.queryCourseGroups.isFetched && queries.queryCourseUserInfosByUser.isFetched && groups.length === 0 && (
                    <Typography>{t("noCourse", "受講している講座がありません。")}</Typography>
                )}
            </Box>
        </>
    );
}
