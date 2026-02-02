"use client";

import { useState } from "react";
import { CommonDataContext, ExpandMap, LinqusUsersContext, useCommonData, useLinqusUsers } from "./hook";

export default function Layout({
    children
}: {
    children: React.ReactNode,
}) {
    const value = useLinqusUsers();
    const [expandMap, setExpandMap] = useState<ExpandMap>({});
    const commonData = {
        expandMap,
        setExpandMap,
    };
    return (
        <LinqusUsersContext.Provider value={value}>
            <CommonDataContext.Provider value={commonData}>
                {children}
            </CommonDataContext.Provider>
        </LinqusUsersContext.Provider>
    );
}
