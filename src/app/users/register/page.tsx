"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Box, Toolbar, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import RegisterUserForm from "./RegisterUserForm";
import { useUpdatedAt } from "@/hooks/ui";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "users/register" });
    const [updatedAt, update] = useUpdatedAt("createUser");
    
    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Link href="/users/">{t("users", "ユーザー")}</Link>
                <Typography>{t("register", "登録")}</Typography>
            </MiraCalBreadcrumbs>
            <Toolbar sx={{ pt: 2 }}>
                <Box display="flex" flexGrow={1} gap={1}>
                    <Typography variant="h5" flexGrow={1}>{t("register", "登録")}</Typography>
                </Box>
            </Toolbar>
            <RegisterUserForm key={updatedAt} update={update} />
        </>
    );
}
