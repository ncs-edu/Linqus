"use client";

import { useState } from "react";
import { CommonDataContext, ExpandMap, MiraCalUsersContext, useCommonData, useMiraCalUsers } from "./hook";

export default function Layout({
    children
}: {
    children: React.ReactNode,
}) {
    const value = useMiraCalUsers();
    const [expandMap, setExpandMap] = useState<ExpandMap>({});
    const commonData = {
        expandMap,
        setExpandMap,
    };
    return (
        <MiraCalUsersContext.Provider value={value}>
            <CommonDataContext.Provider value={commonData}>
                {children}
            </CommonDataContext.Provider>
        </MiraCalUsersContext.Provider>
    );
}
