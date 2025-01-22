"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Box, Toolbar, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useUpdatedAt } from "@/hooks/ui";
import BulkImportForm from "./BulkImportForm";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "users/bulkImport" });
    const [updatedAt, update] = useUpdatedAt("createUsers");

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/users/">{t("users", "ユーザー")}</Link>
                <Typography>{t("bulkImport", "一括取込")}</Typography>
            </MiraCalBreadcrumbs>
            <Toolbar sx={{ pt: 2 }}>
                <Box display="flex" flexGrow={1} gap={1}>
                    <Typography variant="h5" flexGrow={1}>{t("bulkImport", "一括取込")}</Typography>
                </Box>
            </Toolbar>
            <BulkImportForm key={updatedAt} update={update} />
        </>
    );
}
