"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Box, Typography } from "@mui/material";
import LinqusBreadcrumbs from "@/components/LinqusBreadcrumbs";
import { useUpdatedAt } from "@/hooks/ui";
import BulkImportForm from "./BulkImportForm";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "users/bulkImport" });
    const [updatedAt, update] = useUpdatedAt("createUsers");

    return (
        <>
            <LinqusBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/users/">{t("users", "ユーザー")}</Link>
                <Typography>{t("bulkImport", "一括取込")}</Typography>
            </LinqusBreadcrumbs>
            <Box pt={2}>
                <BulkImportForm key={updatedAt} update={update} />
            </Box>
        </>
    );
}
