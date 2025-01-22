"use client";

import { useCallback, useState } from "react";
import { Box, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import { MiraCalPDF } from "@/components/MiraCalPDF";
import { useContentsHeight, useUpdatedAt } from "@/hooks/ui";

export default function Page() {
    const { contentsHeight, elementRef } = useContentsHeight();
    const [page, setPage] = useState(1);
    const [updatedAt, update] = useUpdatedAt("pdf");
    const changePage = useCallback((page: number) => {
        setPage(page);
        update();
    }, [update]);
    return (
        <>
        <Typography variant="h5">object要素でPDFを表示</Typography>
        <List dense>
            <ListItemButton onClick={() => changePage(1)}>
                <ListItemText>1</ListItemText>
            </ListItemButton>
            <ListItemButton onClick={() => changePage(2)}>
                <ListItemText>2</ListItemText>
            </ListItemButton>
            <ListItemButton onClick={() => changePage(3)}>
                <ListItemText>3</ListItemText>
            </ListItemButton>
        </List>
        <Box ref={elementRef}></Box>
        <MiraCalPDF key={updatedAt} url={`/mistitled_outlines_example.pdf#page=${page}`} width="100%" height={`${contentsHeight}`} />
        </>
    );
};
