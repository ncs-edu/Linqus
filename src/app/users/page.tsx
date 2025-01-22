"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import { useMiraCalUsersContext } from "./hook";
import UsersTable from "./UsersTable";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "users/index" });
    const query = useMiraCalUsersContext();

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Typography>{t("users", "ユーザー")}</Typography>
            </MiraCalBreadcrumbs>
            <Box>
                {query.isLoading && (
                    <p>loading...</p>
                )}
                {query.isFetched && (
                    <UsersTable />
                )}
            </Box>
        </>
    )
}