"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import LinqusBreadcrumbs from "@/components/LinqusBreadcrumbs";
import SettingsLinkTabs from "../SettingsLinkTabs";
import { useListQueries } from "../hook";
import CoursesTable from "./CoursesTable";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "settings/(course)/index" });
    const queries = useListQueries();

    return (
        <>
            <LinqusBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Typography>{t("settings", "設定")}</Typography>
            </LinqusBreadcrumbs>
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
