"use client";

import { useCallback, useState } from "react";
import { Box, Button, TextField } from "@mui/material";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { graphqlGetResourceURL } from "@/services/graphql";

export default function Page() {
    const enqueueSnackbar = useEnqueueSnackbar();
    const [resourcePath, setResourcePath] = useState("");
    const [resourceURL, setResourceURL] = useState("");
    const showError = useCallback((error: any) => {
        console.log(error);
        if (!!error.message) {
          enqueueSnackbar(error.message, { variant: "error" });
          return;
        }
        for (const e of error.errors) {
          enqueueSnackbar(e.message, { variant: "error" });
        }
      }, [enqueueSnackbar]);
    const miracalGetResourceURL = useCallback(async () => {
        try {
            const url = await graphqlGetResourceURL(resourcePath);
            console.log(url);
            setResourceURL(url);
            enqueueSnackbar(url, { variant: "success" });
        } catch (e) {
            showError(e);
        }
    }, [enqueueSnackbar, showError, resourcePath]);
    return (
        <>
            <Box>
                <Button variant="contained" onClick={miracalGetResourceURL}>miracalGetResourceURL</Button>
            </Box>
            <Box sx={{ mt: 2 }}>
                <TextField label="Resource URL" value={resourcePath} variant="outlined" fullWidth onChange={(e) => {
                    setResourcePath(e.target.value);
                    setResourceURL("");
                }} />
            </Box>
            {!!resourceURL && (
                <Box>
                    <Button variant="contained" component="a" href={resourceURL}>Download</Button>
                </Box>
            )}
        </>
    );
}
