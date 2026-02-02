"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import LinqusBreadcrumbs from "@/components/LinqusBreadcrumbs";
import SettingsLinkTabs from "../SettingsLinkTabs";
import SystemSettingsTable from "./SystemSettingsTable";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "settings/system/index" });

    return (
        <>
            <LinqusBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/settings">{t("settings", "設定")}</Link>
                <Typography>{t("systemSettings", "システム設定")}</Typography>
            </LinqusBreadcrumbs>
            <SettingsLinkTabs />
            <Box>
                <SystemSettingsTable />
            </Box>
        </>
    )
}
