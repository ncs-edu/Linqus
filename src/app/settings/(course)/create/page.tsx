"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Box, Toolbar, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useUpdatedAt } from "@/hooks/ui";
import CreateCourseForm from "./CreateCourseForm";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "settings/(course)/create/index" });
    const [updatedAt, update] = useUpdatedAt("createCourse");

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/settings">{t("settings", "設定")}</Link>
                <Typography>{t("createCourse", "講座作成")}</Typography>
            </MiraCalBreadcrumbs>
            <Toolbar sx={{ pt: 2 }}>
                <Box display="flex" flexGrow={1} gap={1}>
                    <Typography variant="h5" flexGrow={1}>{t("createCourse", "講座作成")}</Typography>
                </Box>
            </Toolbar>
            <CreateCourseForm key={updatedAt} update={update} />
        </>
    );
}
