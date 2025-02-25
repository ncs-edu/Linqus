"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useUpdatedAt } from "@/hooks/ui";
import CreateSystemSettingForm from "./CreateSystemSettingForm";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "settings/system/create/index" });
    const [updatedAt, update] = useUpdatedAt("createSystemSetting");

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/settings">{t("settings", "設定")}</Link>
                <Link href="/settings/system">{t("systemSettings", "システム設定")}</Link>
                <Typography>{t("createSystemSetting", "システム設定作成")}</Typography>
            </MiraCalBreadcrumbs>
            <Box pt={2}>
                <CreateSystemSettingForm key={updatedAt} update={update} />
            </Box>
        </>
    )
}
