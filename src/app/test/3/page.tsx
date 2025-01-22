"use client";

import { useState } from "react";
import { Box, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import { useContentsHeight } from "@/hooks/ui";

export default function Page() {
    const { contentsHeight, elementRef } = useContentsHeight();
    const [page, setPage] = useState(1);
    return (
        <>
        <Typography variant="h5">iframe要素でPDFを表示</Typography>
        <List dense>
            <ListItemButton onClick={() => setPage(1)}>
                <ListItemText>1</ListItemText>
            </ListItemButton>
            <ListItemButton onClick={() => setPage(2)}>
                <ListItemText>2</ListItemText>
            </ListItemButton>
            <ListItemButton onClick={() => setPage(3)}>
                <ListItemText>3</ListItemText>
            </ListItemButton>
        </List>
        <Box ref={elementRef}></Box>
        <iframe src={`/mistitled_outlines_example.pdf#page=${page}`} width="100%" height={`${contentsHeight}`} />
        </>
    );
};
