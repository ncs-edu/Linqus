"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Box, Typography } from "@mui/material";
import LinqusBreadcrumbs from "@/components/LinqusBreadcrumbs";
import { useLinqusUsersContext } from "./hook";
import UsersTable from "./UsersTable";

export default function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "users/index" });
    const query = useLinqusUsersContext();

    return (
        <>
            <LinqusBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Typography>{t("users", "ユーザー")}</Typography>
            </LinqusBreadcrumbs>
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