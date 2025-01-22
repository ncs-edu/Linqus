"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Container, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useUpdatedAt } from "@/hooks/ui";
import MiraCalBreadcrumbs from "@/components/MiraCalBreadcrumbs";
import ChangePasswordForm from "./ChangePasswordForm";
import EditUserSettingsForm from "./EditUserSettingsForm";
import ConfirmUserSettingsForm from "./ConfirmUserSettingsForm";

function Page() {
    const { t } = useTranslation("translation", { keyPrefix: "userSettings.index" });
    const [confirmingEmail, setConfirmingEmail] = useState("");
    const [updatedAt_user, update_user] = useUpdatedAt("user");
    const [updatedAt_password, update_password] = useUpdatedAt("password");

    return (
        <>
            <MiraCalBreadcrumbs>
                <Link href="/">{t("home", "ホーム")}</Link>
                <Typography>{t("settings", "設定")}</Typography>
            </MiraCalBreadcrumbs>
            <Container maxWidth="sm" sx={{ py: 1 }}>
                <Stack spacing={4}>
                    <Typography variant="h5">{t("settings", "設定")}</Typography>
                    {confirmingEmail ? (
                        <ConfirmUserSettingsForm
                            update={update_user}
                            confirmingEmail={confirmingEmail}
                            setConfirmingEmail={setConfirmingEmail}
                        />
                    ) : (
                        <>
                            <EditUserSettingsForm
                                key={updatedAt_user}
                                update={update_user}
                                confirmingEmail={confirmingEmail}
                                setConfirmingEmail={setConfirmingEmail}
                            />
                            <ChangePasswordForm
                                key={updatedAt_password}
                                update={update_password}
                            />
                        </>
                    )}
                </Stack>
            </Container>
        </>
    );
}
export default Page;
