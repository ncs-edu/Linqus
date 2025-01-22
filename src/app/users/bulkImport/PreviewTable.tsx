"use client";

import { FC, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useField } from "formik";
import { createColumnHelper } from "@tanstack/react-table";
import MiraCalTable from "@/components/MiraCalTable";
import { useTable, useTableOption } from "@/hooks/table";
import { MiraCalUser } from "@/types/user";
import { getMiraCalUsersFromCsv } from "./util";

const columnHelper = createColumnHelper<MiraCalUser>();

type PreviewTableProps = {
    name: string,
};

export const PreviewTable: FC<PreviewTableProps> = ({ name }) => {
    const { t } = useTranslation("translation", { keyPrefix: "users/bulkImport/PreviewTable" });
    const [field, meta, helper] = useField<string>(name);

    const users = useMemo(() => getMiraCalUsersFromCsv(field.value), [field.value]);

    const columns = useMemo(() => [
        columnHelper.accessor("id", {
            id: "id",
            header: () => t("id", "ID"),
        }),
        columnHelper.accessor("name", {
            header: () => t("name", "氏名"),
        }),
        columnHelper.accessor("email", {
            header: () => t("email", "メールアドレス"),
        }),
        columnHelper.accessor("isAdmin", {
            header: () => t("isAdmin", "管理者"),
        }),
        columnHelper.accessor("supplementCategory", {
            header: () => t("supplementCategory", "補足分類"),
            filterFn: "equals",
        }),
        columnHelper.accessor("supplement", {
            header: () => t("supplement", "補足"),
            filterFn: "equals",
        }),
    ], [t]);

    const options = useTableOption<MiraCalUser>({
        // sorting: [{
        //     id: "id",
        //     desc: false,
        // }],
    });

    const table = useTable({ data: users, columns, options });

    return (
        <MiraCalTable
            table={table}
        />
    );
};
export default PreviewTable;
