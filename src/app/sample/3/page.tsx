"use client";

import { useMemo } from "react";
import { createColumnHelper } from "@tanstack/react-table";
import { ExtraUserInfo } from "@/API";
import MiraCalTable from "@/components/MiraCalTable";
import { useListAllExtraUserInfos } from "@/services/graphql";
import { useTable, useTableOption } from "@/hooks/table";

const columnHelper = createColumnHelper<ExtraUserInfo>();

export default function Page() {
    const query = useListAllExtraUserInfos();
    const data = useMemo(() => query.data ?? [], [query.data]);
    const columns = useMemo(() => [
        columnHelper.accessor("id", {
            header: () => "ID",
        }),
        columnHelper.accessor("createdAt", {
            header: () => "登録日時",
        }),
    ], []);
    const options = useTableOption<ExtraUserInfo>({
        sorting: [{
            id: "createdAt",
            desc: false,
        }],
    });
    const table = useTable({ data, columns, options });

    return (
        <>
            <p>さんぷる</p>
            {query.isLoading && (
                <p>loading...</p>
            )}
            {query.isFetched && (
                <MiraCalTable table={table} />
            )}
        </>
    );
}
