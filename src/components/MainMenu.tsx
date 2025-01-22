"use client";

import { useTranslation } from "react-i18next";
import { Box, IconButton, ListItem, ListItemIcon, Menu, MenuItem } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import EditNoteIcon from "@mui/icons-material/EditNote";
import SettingsIcon from "@mui/icons-material/Settings";
import { useAuthState } from "@/hooks/auth";
import { useMenu } from "@/hooks/ui";
import Link from "next/link";

export function MainMenu() {
    const { t } = useTranslation("translation", { keyPrefix: "components/MainMenu" });
    const menu = useMenu();
    const authState = useAuthState();

    return (
        <Box>
            <IconButton size="large" onClick={menu.openHandler} color="inherit">
                <MenuIcon />
            </IconButton>
            <Menu open={menu.isOpened} anchorEl={menu.anchorEl} onClose={menu.closeHandler}>
                <Link href="/">
                    <MenuItem onClick={menu.closeHandler}>
                        <ListItemIcon>
                            <HomeIcon />
                        </ListItemIcon>
                        {t("home", "ホーム")}
                    </MenuItem>
                </Link>
                {authState.groups?.admins && (
                    <Link href="users">
                        <MenuItem onClick={menu.closeHandler}>
                            <ListItemIcon>
                                <PeopleAltIcon />
                            </ListItemIcon>
                            {t("users", "ユーザー")}
                        </MenuItem>
                    </Link>
                )}
                <Link href="/cources">
                    <MenuItem onClick={menu.closeHandler}>
                        <ListItemIcon>
                            <LibraryBooksIcon />
                        </ListItemIcon>
                        {t("cources", "講座")}
                    </MenuItem>
                </Link>
                {authState.groups?.admins && (
                    <Link href="/editCources">
                        <MenuItem onClick={menu.closeHandler}>
                            <ListItemIcon>
                                <EditNoteIcon />
                            </ListItemIcon>
                            {t("editCources", "講座編集")}
                        </MenuItem>
                    </Link>
                )}
                {authState.groups?.admins && (
                    <Link href="/settings">
                        <MenuItem onClick={menu.closeHandler}>
                            <ListItemIcon>
                                <SettingsIcon />
                            </ListItemIcon>
                            {t("settings", "設定")}
                        </MenuItem>
                    </Link>
                )}
            </Menu>
        </Box>
    );
}
export default MainMenu;
