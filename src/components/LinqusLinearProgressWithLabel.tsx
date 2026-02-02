import { FC } from "react";
import { Box, LinearProgress, Typography } from "@mui/material";

type LinqusLinearProgressWithLabelProps = {
    value: number,
    label: string,
};

export const LinqusLinearProgressWithLabel: FC<LinqusLinearProgressWithLabelProps> = ({
    value,
    label,
}) => {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ minWidth: 20 }}>
                <Typography variant="body2" color="text.secondary">{label}</Typography>
            </Box>
            <Box sx={{ width: '100%', ml: 1 }}>
                <LinearProgress variant="determinate" value={value} />
            </Box>
        </Box>
    );
};
export default LinqusLinearProgressWithLabel;
