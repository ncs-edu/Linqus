"use client";

import { useContentsHeight } from "@/hooks/ui";
import { Box, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import { useState } from "react";

export default function Page() {
    const { contentsHeight, elementRef } = useContentsHeight();
    const [page, setPage] = useState(1);    
    const pdfURL = encodeURIComponent(`${window.location.origin}/mistitled_outlines_example.pdf`);
    const viewerURL = `/pdfjs-legacy/web/viewer.html?file=${pdfURL}#page=${page}`;
    return (
        <>
            <Typography variant="h5">iframe要素でPDF.js(legacy)のviewerでPDFを表示</Typography>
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
            <iframe src={viewerURL} width="100%" height={`${contentsHeight}`} />
        </>
    );
};
