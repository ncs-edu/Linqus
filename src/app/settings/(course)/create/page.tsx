"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Box, Typography } from "@mui/material";
import LinqusBreadcrumbs from "@/components/LinqusBreadcrumbs";
import { useUpdatedAt } from "@/hooks/ui";
import CreateCourseForm from "./CreateCourseForm";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "settings/(course)/create/index" });
    const [updatedAt, update] = useUpdatedAt("createCourse");

    return (
        <>
            <LinqusBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/settings">{t("settings", "設定")}</Link>
                <Typography>{t("createCourse", "講座作成")}</Typography>
            </LinqusBreadcrumbs>
            <Box pt={2}>
                <CreateCourseForm key={updatedAt} update={update} />
            </Box>
        </>
    );
}
