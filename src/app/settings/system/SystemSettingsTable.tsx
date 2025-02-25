"use client";

import { FC, useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Box, IconButton, Toolbar, Tooltip } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { createColumnHelper } from "@tanstack/react-table";
import { SystemSetting } from "@/API";
import MiraCalTable from "@/components/MiraCalTable";
import DebouncedTextField from "@/components/DebouncedTextField";
import { useTable, useTableOption } from "@/hooks/table";
import { useListQueries } from "../hook";

const columnHelper = createColumnHelper<SystemSetting>();

type SystemSettingsTableProps = {

};

export const SystemSettingsTable: FC<SystemSettingsTableProps> = ({  }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/system/SystemSettingsTable" });
    const router = useRouter();

    const queries = useListQueries();
    const data = queries.querySystemSettings.data ?? [];

    const columns = useMemo(() => [
        columnHelper.accessor("id", {
            header: () => t("id", "ID"),
        }),
        columnHelper.accessor("value", {
            header: () => t("value", "設定値"),
        }),
    ], [t]);

    const options = useTableOption<SystemSetting>({
        sorting: [{
            id: "id",
            desc: false,
        }],
    });

    const table = useTable({ data, columns, options });

    return (
        <Box borderTop={1} borderColor="divider">
            <Box display="flex" alignItems="center">
                <Box flexGrow={1}>
                    <Toolbar disableGutters>
                        <DebouncedTextField
                            variant="filled"
                            label={t("search", "検索")}
                            size="small"
                            value={table.getState().globalFilter}
                            onChange={table.setGlobalFilter}
                            fullWidth
                        />
                        <Link href="/settings/system/create">
                            <Tooltip title={t("createSystemSetting", "システム設定を追加")}>
                                <IconButton>
                                    <AddIcon />
                                </IconButton>
                            </Tooltip>
                        </Link>
                    </Toolbar>
                </Box>
            </Box>
            <Box>
                <MiraCalTable
                    table={table}
                    onRowClick={x => router.push(`/settings/system/${x.id}`)}
                />
            </Box>
        </Box>
    );
};
export default SystemSettingsTable;
