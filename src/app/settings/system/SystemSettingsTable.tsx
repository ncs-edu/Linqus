"use client";

import { FC, useMemo } from "react";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Box, Button, IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Toolbar, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { createColumnHelper } from "@tanstack/react-table";
import { SystemSetting } from "@/API";
import MiraCalTable from "@/components/MiraCalTable";
import DebouncedTextField from "@/components/DebouncedTextField";
import MiraCalSelectCheckboxHeader from "@/components/MiraCalSelectCheckboxHeader";
import MiraCalSelectCheckboxCell from "@/components/MiraCalSelectCheckboxCell";
import { useTable, useTableOption } from "@/hooks/table";
import { useDialogStateWithData, useMenu } from "@/hooks/ui";
import { useListQueries } from "../hook";
import DeleteSystemSettingDialog from "./DeleteSystemSettingDialog";

const columnHelper = createColumnHelper<SystemSetting>();

type SystemSettingsTableProps = {

};

export const SystemSettingsTable: FC<SystemSettingsTableProps> = ({  }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/system/SystemSettingsTable" });
    const router = useRouter();

    const queries = useListQueries();
    const data = queries.querySystemSettings.data ?? [];

    const columns = useMemo(() => [
        columnHelper.display({
            id: "select",
            header: MiraCalSelectCheckboxHeader,
            cell: MiraCalSelectCheckboxCell,
            maxSize: 20,
        }),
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

    const isSelected = table.getIsSomeRowsSelected() || table.getIsAllRowsSelected();
    const { menuProps, openHandler, withClose } = useMenu();

    const deleteDialogState = useDialogStateWithData<SystemSetting[]>();
    const selectedSystemSettings = table.getSelectedRowModel().rows.map(x => x.original);

    return (
        <Box borderTop={1} borderColor="divider">
            <Box display="flex" alignItems="center">
                <Box flexGrow={1}>
                    {isSelected ? (
                        <Toolbar disableGutters>
                            <Box display="flex" flexGrow={1} gap={1} mr={2} alignItems="center">
                                <Box>{t("selectedRows", "{{count}}件選択中", { count: table.getSelectedRowModel().rows.length })}</Box>
                                <Button variant="outlined" onClick={() => table.resetRowSelection()}>{t("clearSelection", "選択解除")}</Button>
                            </Box>
                            <Button variant="outlined" onClick={openHandler}>{t("action", "操作")}</Button>
                            <Menu {...menuProps}>
                                <MenuItem onClick={withClose(() => deleteDialogState.open(selectedSystemSettings))}>
                                    <ListItemIcon>
                                        <DeleteIcon />
                                    </ListItemIcon>
                                    <ListItemText>
                                        {t("delete", "削除")}
                                    </ListItemText>
                                </MenuItem>
                            </Menu>
                        </Toolbar>
                    ) : (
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
                    )}
                </Box>
            </Box>
            <Box>
                <MiraCalTable
                    table={table}
                    onRowClick={x => router.push(`/settings/system/${x.id}`)}
                />
            </Box>
            <DeleteSystemSettingDialog {...deleteDialogState} onDelete={() => table.resetRowSelection()} />
        </Box>
    );
};
export default SystemSettingsTable;
