"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Box, Typography } from "@mui/material";
import LinqusBreadcrumbs from "@/components/LinqusBreadcrumbs";
import EditSystemSettingForm from "./EditSystemSettingForm";

export default function Page({ params }: { params: { id: string } } ) {
    const id = decodeURIComponent(params.id);
    const { t } = useTranslation("translation", { keyPrefix: "settings/system/[id]/index" });

    return (
        <>
            <LinqusBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/settings">{t("settings", "設定")}</Link>
                <Link href="/settings/system">{t("systemSettings", "システム設定")}</Link>
                <Typography>{id}</Typography>
            </LinqusBreadcrumbs>
            <Box pt={2}>
                <EditSystemSettingForm id={id} />
            </Box>
        </>
    )
}
