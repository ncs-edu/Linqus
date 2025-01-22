"use client";

import { useContentsHeight } from "@/hooks/ui";
import { Box, Typography } from "@mui/material";

export default function Page() {
    const { contentsHeight, elementRef } = useContentsHeight();
    return (
        <>
            <Typography variant="h5">object要素でpdfを表示</Typography>
            <Box ref={elementRef}></Box>
            <object data="/test.pdf" type="application/pdf" width="100%" height={contentsHeight} />
        </>
    );
};
