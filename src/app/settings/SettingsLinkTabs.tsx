"use client";

import LinkTab from "@/components/LinkTab";
import LinkTabs from "@/components/LinkTabs";
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function SettingsLinkTabs() {
    const { t } = useTranslation("translation", { keyPrefix: "settings/SettingsLinkTabs" });
    return (
        <Box borderBottom={1} borderColor="divider" pt={1}>
            <LinkTabs>
                <LinkTab
                    value="/settings"
                    label={t("course", "講座")}
                    exact
                />
                <LinkTab
                    value="/settings/courseGroup"
                    label={t("courseGroup", "講座分類")}
                />
                <LinkTab
                    value="/settings/system"
                    label={t("systemSetting", "システム設定")}
                />
            </LinkTabs>
        </Box>
    );
}
