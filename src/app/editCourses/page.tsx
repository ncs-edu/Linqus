"use client";

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Card, CardContent, Toolbar, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useListQueries } from "./hook";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/index" });

    const query = useListQueries();
    const groupIdSet = useMemo(() => new Set((query.queryCourses.data ?? []).map(x => x.groupId)), [query.queryCourses.data]);
    const groups = useMemo(() => (query.queryCourseGroups.data ?? []).filter(x => groupIdSet.has(x.id)).toSorted((a, b) => a.name.localeCompare(b.name)), [query.queryCourseGroups.data, groupIdSet]);

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Typography>{t("editCourses", "講座編集")}</Typography>
            </MiraCalBreadcrumbs>
            <Box>
                <Toolbar variant="dense" sx={{ pt: 2 }}>
                    <Typography variant="h5" flexGrow={1}>{t("editCourses", "講座編集")}</Typography>
                </Toolbar>
            </Box>
            <Box display="flex" flexDirection="row" flexWrap="wrap" gap={2} pt={2}>
                {groups.map(group => (
                    <Link key={group.id} href={`/editCourses/${group.id}`}>
                        <Card>
                            <CardContent>
                                <Typography>{group.name}</Typography>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
                {query.queryCourses.isFetched && query.queryCourseGroups.isFetched && groups.length === 0 && (
                    <Typography>{t("noCourse", "講座が存在しません。設定ページで講座を作成してください。")}</Typography>
                )}
            </Box>
        </>
    );
}
