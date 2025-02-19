"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import EditCourseGroupForm from "./EditCourseGroupForm";

export default function Page({ params }: { params: { id: string } }) {
    const { t } = useTranslation("translation", { keyPrefix: "settings/courseGroup/[id]/index"});
    const id = decodeURIComponent(params.id);

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/settings">{t("settings", "設定")}</Link>
                <Link href="/settings/courseGroup">{t("courseGroup", "講座分類")}</Link>
                <Typography>{id}</Typography>
            </MiraCalBreadcrumbs>
            <Box pt={2}>
                <EditCourseGroupForm id={id} />
            </Box>
        </>
    );
}
