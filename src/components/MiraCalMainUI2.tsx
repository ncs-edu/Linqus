import { FC, PropsWithChildren } from "react";
import Link from "next/link";
import Image from "next/image";
import { AppBar, Box, ButtonBase, Toolbar } from "@mui/material";
import MainMenu from "./MainMenu";
import LanguageMenu from "./LanguageMenu";
import UserMenu from "./UserMenu";

export const MiraCalMainUI2: FC<PropsWithChildren> = ({ children }) => {
    return (
        <>
            <AppBar position="sticky">
                <Toolbar variant="dense">
                    <MainMenu />
                    <Box flexGrow={1}>
                        <Link href="/">
                            <ButtonBase>
                                <Image width={90} height={27} alt="MiraCal" src="/img/logo@0.25x.png" priority />
                            </ButtonBase>
                        </Link>
                    </Box>
                    <LanguageMenu />
                    <UserMenu />
                </Toolbar>
            </AppBar>
            <Box component="main" sx={{ p: 2, pb: 0 }}>
                {children}
            </Box>
        </>
    );
};
export default MiraCalMainUI2;
