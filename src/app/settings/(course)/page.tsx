"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import SettingsLinkTabs from "../SettingsLinkTabs";
import { useListQueries } from "../hook";
import CoursesTable from "./CoursesTable";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "settings/(course)/index" });
    const queries = useListQueries();

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Typography>{t("settings", "設定")}</Typography>
            </MiraCalBreadcrumbs>
            <SettingsLinkTabs />
            <Box>
                {queries.queryCourses.isLoading && (
                    <p>loading...</p>
                )}
                {queries.queryCourses.isFetched && (
                    <CoursesTable />
                )}
            </Box>
        </>
    );
}
