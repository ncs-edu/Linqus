"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Box, Toolbar, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useUpdatedAt } from "@/hooks/ui";
import CreateCourseGroupForm from "./CreateCourseGroupForm";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "settings/courseGroup/create/index" });
    const [updatedAt, update] = useUpdatedAt("createCourseGroup");

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/settings">{t("settings", "設定")}</Link>
                <Link href="/settings/courseGroup">{t("courseGroup", "講座分類")}</Link>
                <Typography>{t("createCourseGroup", "講座分類作成")}</Typography>
            </MiraCalBreadcrumbs>
            <Toolbar sx={{ pt: 2 }}>
                <Box display="flex" flexGrow={1} gap={1}>
                    <Typography variant="h5" flexGrow={1}>{t("createCourseGroup", "講座分類作成")}</Typography>
                </Box>
            </Toolbar>
            <CreateCourseGroupForm key={updatedAt} update={update} />
        </>
    );
}
