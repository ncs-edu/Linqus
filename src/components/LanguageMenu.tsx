"use client";

import i18n from "i18next";
import { Box, IconButton, Menu, MenuItem } from "@mui/material";
import LanguageIcon from '@mui/icons-material/Language';
import { useMenu } from "@/hooks/ui";

export function LanguageMenu() {
    const { menuProps, openHandler, withClose } = useMenu();

    return (
        <Box>
            <IconButton size="large" onClick={openHandler} color="inherit">
                <LanguageIcon />
            </IconButton>
            <Menu {...menuProps}>
                <MenuItem onClick={withClose(() => i18n.changeLanguage("ja"))}>日本語</MenuItem>
                <MenuItem onClick={withClose(() => i18n.changeLanguage("en"))}>English</MenuItem>
            </Menu>
        </Box>
    );
}
export default LanguageMenu;
