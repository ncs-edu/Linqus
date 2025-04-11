"use client";

import { FC, PropsWithChildren, useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";
import { Box, ButtonBase, Divider, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar } from "@mui/material";
import { styled, Theme, CSSObject } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import HomeIcon from "@mui/icons-material/Home"
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import EditNoteIcon from "@mui/icons-material/EditNote";
import SettingsIcon from "@mui/icons-material/Settings";
import { useAuthState } from "@/hooks/auth";
import LanguageMenu from "./LanguageMenu";
import UserMenu from "./UserMenu";

// 次のページを参考にして作成した
// https://mui.com/material-ui/react-drawer/#mini-variant-drawer

const drawerWidth = 200;

const openedMixin = (theme: Theme): CSSObject => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
    transition: theme.transitions.create("width", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: "hidden",
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up("sm")]: {
        width: `calc(${theme.spacing(8)} + 1px)`,
    },
});

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
}));

interface AppBarProps extends MuiAppBarProps {
    open?: boolean;
}

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    transition: theme.transitions.create(["width", "margin"], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(["width", "margin"], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== "open" })(
    ({ theme, open }) => ({
        width: drawerWidth,
        flexShrink: 0,
        whiteSpace: "nowrap",
        boxSizing: "border-box",
        ...(open && {
            ...openedMixin(theme),
            "& .MuiDrawer-paper": openedMixin(theme),
        }),
        ...(!open && {
            ...closedMixin(theme),
            "& .MuiDrawer-paper": closedMixin(theme),
        }),
    }),
);

type LinkItemProps = {
    open: boolean,
    href: string,
    text: string,
    icon: React.ReactNode
};
const LinkItem: FC<LinkItemProps> = ({ open, href, text, icon }) => {
    return (
        <Link href={href}>
            <ListItem disablePadding sx={{ display: "block" }}>
                <ListItemButton
                    sx={{
                        minHeight: 48,
                        justifyContent: open ? "initial" : "center",
                        px: 2.5,
                    }}
                >
                    <ListItemIcon
                        sx={{
                            minWidth: 0,
                            mr: open ? 3 : "auto",
                            justifyContent: "center",
                        }}
                    >
                        {icon}
                    </ListItemIcon>
                    <ListItemText primary={text} sx={{ opacity: open ? 1 : 0 }} />
                </ListItemButton>
            </ListItem>
        </Link>
    );
};

export const MiraCalMainUI: FC<PropsWithChildren> = ({
    children,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "components.MiraCalMainUI" });
    const authState = useAuthState();
    const [open, setOpen] = useState(true);
    const handleDrawerOpen = useCallback(() => {
        setOpen(true);
    }, [setOpen]);
    const handleDrawerClose = useCallback(() => {
        setOpen(false);
    }, [setOpen]);

    return (
        <Box sx={{ display: "flex" }}>
            <AppBar position="fixed" open={open}>
                <Toolbar variant="dense">
                    <IconButton
                        color="inherit"
                        aria-label="open drawer"
                        onClick={handleDrawerOpen}
                        edge="start"
                        sx={{
                            marginRight: 5,
                            ...(open && { display: "none" }),
                        }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Box flexGrow={1}>
                        <Link href="/">
                            <ButtonBase sx={{ py: 2, px: 1 }}>
                                <Image width={90} height={27} alt="MiraCal" src="/img/logo@0.25x.png" priority />
                            </ButtonBase>
                        </Link>
                    </Box>
                    <LanguageMenu />
                    <UserMenu />
                </Toolbar>
            </AppBar>
            <Drawer variant="permanent" open={open}>
                <DrawerHeader>
                    <IconButton onClick={handleDrawerClose}>
                        <ChevronLeftIcon />
                    </IconButton>
                </DrawerHeader>
                <Divider />
                <List>
                    <LinkItem
                        open={open}
                        href="/"
                        text={t("home", "ホーム")}
                        icon={<HomeIcon />}
                    />
                    <LinkItem
                        open={open}
                        href="/courses"
                        text={t("courses", "講座")}
                        icon={<LibraryBooksIcon />}
                    />
                    {authState.groups?.admins && (<LinkItem
                        open={open}
                        href="/editCourses"
                        text={t("editCourses", "講座編集")}
                        icon={<EditNoteIcon />}
                    />)}
                    {authState.groups?.admins && (<LinkItem
                        open={open}
                        href="/users"
                        text={t("users", "ユーザー")}
                        icon={<PeopleAltIcon />}
                    />)}
                    {authState.groups?.admins && (<LinkItem
                        open={open}
                        href="/settings"
                        text={t("settings", "設定")}
                        icon={<SettingsIcon />}
                    />)}
                </List>
            </Drawer>
            <Box component="main" sx={{ flexGrow: 1, p: 2, pb: 0 }}>
                <DrawerHeader />
                {children}
            </Box>
        </Box>
    );
};
export default MiraCalMainUI;
