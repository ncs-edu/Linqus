"use client";

import { Children, FC, isValidElement, useMemo } from "react";
import { usePathname } from "next/navigation";
import { Tabs, TabsProps } from "@mui/material";

type LinkTabsProps = TabsProps & {

};

export const LinkTabs: FC<LinkTabsProps> = ({ children }) => {
    const pathname = usePathname();
    const value = useMemo(() => {
        const pathnameWithoutTrailingSlash = pathname.replace(/\/$/, "");

        const item = Children.toArray(children).map(child => {
            if (!isValidElement(child)) {
                return false;
            }
            const { value, exact } = child.props;
            return { value, exact: !!exact } as { value: string, exact: boolean };
        }).find(item => {
            if (!item) {
                return false;
            }
            const { value, exact } = item;
            if (exact) {
                return value === pathnameWithoutTrailingSlash;
            }
            return new RegExp(`^${value}`).test(pathnameWithoutTrailingSlash);
        });

        return item ? item.value : false;
    }, [children, pathname]);

    return (
        <Tabs value={value}>
            {children}
        </Tabs>
    );
};
export default LinkTabs;
