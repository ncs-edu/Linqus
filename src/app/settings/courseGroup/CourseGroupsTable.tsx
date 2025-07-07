"use client";

import { FC, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Box, Button, IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Toolbar, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { createColumnHelper } from "@tanstack/react-table";
import { CourseGroup } from "@/API";
import MiraCalSelectCheckboxHeader from "@/components/MiraCalSelectCheckboxHeader";
import MiraCalSelectCheckboxCell from "@/components/MiraCalSelectCheckboxCell";
import MiraCalTable from "@/components/MiraCalTable";
import DebouncedTextField from "@/components/DebouncedTextField";
import { useTable, useTableOption } from "@/hooks/table";
import { useDialogStateWithData, useMenu } from "@/hooks/ui";
import { useListQueries } from "../hook";
import DeleteCourseGroupDialog from "./DeleteCourseGroupDialog";

const columnHelper = createColumnHelper<CourseGroup>();

type CourseGroupsTableProps = {

};

export const CourseGroupsTable: FC<CourseGroupsTableProps> = ({  }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/courseGroup/CourseGroupsTable" });
    const router = useRouter();

    const queries = useListQueries();
    const data = queries.queryCourseGroups.data ?? [];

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
        columnHelper.accessor("name", {
            header: () => t("courseGroup", "講座分類"),
        }),
    ], [t]);

    const options = useTableOption<CourseGroup>({
        sorting: [{
            id: "name",
            desc: false,
        }],
    });

    const table = useTable({ data, columns, options });

    const isSelected = table.getIsSomeRowsSelected() || table.getIsAllRowsSelected();
    const { menuProps, openHandler, withClose } = useMenu();

    const deleteDialogState = useDialogStateWithData<CourseGroup[]>();
    const selectedCourseGroups = table.getSelectedRowModel().rows.map(x => x.original);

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
                                <MenuItem onClick={withClose(() => deleteDialogState.open(selectedCourseGroups))}>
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
                            <Link href="/settings/courseGroup/create">
                                <Tooltip title={t("createCourseGroup", "講座分類を追加")}>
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
                    onRowClick={courseGroup => router.push(`/settings/courseGroup/${courseGroup.id}`, {scroll: true})}
                />
            </Box>
            <DeleteCourseGroupDialog {...deleteDialogState} onDelete={() => table.resetRowSelection()} />
        </Box>
    );
};
export default CourseGroupsTable;
