"use client";

import { useContentsHeight } from "@/hooks/ui";
import { Box, Typography } from "@mui/material";

export default function Page() {
    const { contentsHeight, elementRef } = useContentsHeight();
    const pdfURL = encodeURIComponent(`${window.location.origin}/mistitled_outlines_example.pdf`);
    const viewerURL = `/pdfjs-legacy/web/viewer2.html?file=${pdfURL}#pagemode=none`;
    return (
        <>
            <Typography variant="h5">test6 PDF.jsのviewer.htmlを修正して印刷・ダウンロードボタンなどを非表示にした</Typography>
            <Box ref={elementRef}></Box>
            <iframe src={viewerURL} width="100%" height={`${contentsHeight}`} />
        </>
    );
};
