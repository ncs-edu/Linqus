import { FC } from "react";
import { Tab, TabProps } from "@mui/material";
import Link from "next/link";

type LinkTabProps = TabProps & {
    exact?: boolean;
};

export const LinkTab: FC<LinkTabProps> = ({ value, exact=false, ...props }) => {
    return (
        <Link href={value}>
            <Tab
                value={value}
                {...props}
            />
        </Link>
    );
};
export default LinkTab;
