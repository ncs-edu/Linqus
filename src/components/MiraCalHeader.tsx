import { AppBar, Box, ButtonBase, Toolbar } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import UserMenu from "./UserMenu";
import LanguageMenu from "./LanguageMenu";

export function MiraCalHeader() {
    return (
        <AppBar position="sticky">
            <Toolbar>
                <Box flexGrow={1}>
                    <Link href="/">
                        <ButtonBase sx={{ py: 2, px: 1 }}>
                            <Image width={90} height={27} alt="MiraCal" src="/img/logo@0.25x.png" />
                        </ButtonBase>
                    </Link>
                </Box>
                <LanguageMenu />
                <UserMenu />
            </Toolbar>
        </AppBar>
    );
}
export default MiraCalHeader;
