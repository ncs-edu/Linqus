"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import SettingsLinkTabs from "../SettingsLinkTabs";
import CourseGroupsTable from "./CourseGroupsTable";
import { useListQueries } from "../hook";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "settings/courseGroup/index" });
    const queries = useListQueries();

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/settings">{t("settings", "設定")}</Link>
                <Typography>{t("courseGroup", "講座分類")}</Typography>
            </MiraCalBreadcrumbs>
            <SettingsLinkTabs />
            <Box>
                {queries.queryCourseGroups.isLoading && (
                    <p>loading...</p>
                )}
                {queries.queryCourseGroups.isFetched && (
                    <CourseGroupsTable />
                )}
            </Box>
        </>
    );
}
