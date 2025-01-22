"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Box, Toolbar, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import EditUserForm from "./EditUserForm";

export default function Page({ params }: { params: { id: string } }) {
    const { t } = useTranslation("translation", { keyPrefix: "users/[id]" });
    const id = decodeURIComponent(params.id);

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/users/">{t("users", "ユーザー")}</Link>
                <Typography>{id}</Typography>
            </MiraCalBreadcrumbs>
            <Toolbar sx={{ pt: 2 }}>
                <Box display="flex" flexGrow={1} gap={1}>
                    <Typography variant="h5" flexGrow={1}>{id}</Typography>
                </Box>
            </Toolbar>
            <EditUserForm id={id} />
        </>
    );
}
