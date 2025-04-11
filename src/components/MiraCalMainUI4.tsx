"use client";

import { FC, PropsWithChildren, useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import Image from "next/image";
import { Box, ButtonBase, Divider, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Slide, Toolbar, useMediaQuery, useScrollTrigger } from "@mui/material";
import { styled } from "@mui/material/styles";
import Drawer from "@mui/material/Drawer";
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
// https://mui.com/material-ui/react-drawer/#persistent-drawer

const drawerWidth = 200;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })<{
    open?: boolean;
}>(({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
    ...(open && {
        transition: theme.transitions.create("margin", {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
        }),
        marginLeft: 0,
    }),
}));

interface AppBarProps extends MuiAppBarProps {
    open?: boolean;
}

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
    transition: theme.transitions.create(["margin", "width"], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        width: `calc(100% - ${drawerWidth}px)`,
        marginLeft: `${drawerWidth}px`,
        transition: theme.transitions.create(["margin", "width"], {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: "flex-end",
}));

type LinkItemProps = {
    href: string,
    text: string,
    icon: React.ReactNode
};
const LinkItem: FC<LinkItemProps> = ({ href, text, icon }) => {
    return (
        <Link href={href}>
            <ListItem disablePadding>
                <ListItemButton>
                    <ListItemIcon>
                        {icon}
                    </ListItemIcon>
                    <ListItemText primary={text} />
                </ListItemButton>
            </ListItem>
        </Link>
    );
};

type HideOnScrollProps = {
    window?: () => Window,
    children: React.ReactElement,
};

const HideOnScroll: FC<HideOnScrollProps> = ({
    window,
    children,
}) => {
    const trigger = useScrollTrigger({
        target: window ? window() : undefined,
    });

    return (
        <Slide appear={false} direction="down" in={!trigger}>
            {children}
        </Slide>
    );
};

export const MiraCalMainUI4: FC<PropsWithChildren> = ({
    children,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "components.MiraCalMainUI" });
    const isWideEnough = useMediaQuery("(min-width:1000px)", { noSsr: true });
    const authState = useAuthState();
    const [open, setOpen] = useState(isWideEnough);
    const handleDrawerOpen = useCallback(() => {
        setOpen(true);
    }, [setOpen]);
    const handleDrawerClose = useCallback(() => {
        setOpen(false);
    }, [setOpen]);

    return (
        <Box sx={{ display: "flex" }}>
            <HideOnScroll>
                <AppBar position="fixed" open={open}>
                    <Toolbar variant="dense">
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            onClick={handleDrawerOpen}
                            edge="start"
                            sx={{
                                marginRight: 2,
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
            </HideOnScroll>
            <Drawer
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                        boxSizing: "border-box",
                    },
                }}
                variant="persistent"
                anchor="left"
                open={open}
            >
                <DrawerHeader>
                    <IconButton onClick={handleDrawerClose}>
                        <ChevronLeftIcon />
                    </IconButton>
                </DrawerHeader>
                <Divider />
                <List>
                    <LinkItem
                        href="/"
                        text={t("home", "ホーム")}
                        icon={<HomeIcon />}
                    />
                    <LinkItem
                        href="/courses"
                        text={t("courses", "講座")}
                        icon={<LibraryBooksIcon />}
                    />
                    {authState.groups?.admins && (<LinkItem
                        href="/editCourses"
                        text={t("editCourses", "講座編集")}
                        icon={<EditNoteIcon />}
                    />)}
                    {authState.groups?.admins && (<LinkItem
                        href="/users"
                        text={t("users", "ユーザー")}
                        icon={<PeopleAltIcon />}
                    />)}
                    {authState.groups?.admins && (<LinkItem
                        href="/settings"
                        text={t("settings", "設定")}
                        icon={<SettingsIcon />}
                    />)}
                </List>
            </Drawer>
            <Main open={open} sx={{ p: { xs: 1, sm: 2 }, pb: { xs: 0, sm: 0 } }}>
                <DrawerHeader />
                {children}
            </Main>
        </Box>
    );
};
export default MiraCalMainUI4;
