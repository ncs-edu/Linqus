"use client";

import { FC, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Box, Button, Divider, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Menu, MenuItem, Toolbar } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import MenuIcon from "@mui/icons-material/Menu";
import EditIcon from "@mui/icons-material/Edit";
import { createColumnHelper } from "@tanstack/react-table";
import MiraCalSelectCheckboxHeader from "@/components/MiraCalSelectCheckboxHeader";
import MiraCalSelectCheckboxCell from "@/components/MiraCalSelectCheckboxCell";
import { CourseUser, UseCourseUsersResult } from "./user";
import { useTable, useTableOption } from "@/hooks/table";
import MiraCalTable from "@/components/MiraCalTable";
import DebouncedTextField from "@/components/DebouncedTextField";
import { useDialogStateWithData, useMenu } from "@/hooks/ui";
import BulkEditUserDialog from "./BulkEditUserDialog";

type ExpandMap = {
    [key: string]: boolean,
};

type TableRowData = CourseUser & {
    isMemberStr: string,
    beginDateStr: string,
    endDateStr: string,
};

const columnHelper = createColumnHelper<TableRowData>();

type EditUsersTableProps = {
    query: UseCourseUsersResult,
};

export const EditUsersTable: FC<EditUsersTableProps> = ({ query }) => {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/editUsers/EditUsersTable" });

    const data = useMemo(() => query.data.map(x => ({
        ...x,
        isMemberStr: x.isMember ? "受講者" : "",
        beginDateStr: x.beginDate?.toISOString().substring(0, 10).replaceAll("-", "/") ?? "",
        endDateStr: x.endDate?.toISOString().substring(0, 10).replaceAll("-", "/") ?? "",
    })), [query.data]);

    const columns = useMemo(() => [
        columnHelper.display({
            id: "select",
            header: MiraCalSelectCheckboxHeader,
            cell: MiraCalSelectCheckboxCell,
            maxSize: 20,
        }),
        columnHelper.accessor("id", {
            id: "id",
            header: () => t("id", "ID"),
        }),
        columnHelper.accessor("name", {
            header: () => t("name", "氏名"),
        }),
        columnHelper.accessor("supplementCategory", {
            header: () => t("supplementCategory", "補足分類"),
            filterFn: "equals",
        }),
        columnHelper.accessor("supplement", {
            header: () => t("supplement", "補足"),
            filterFn: "equals",
        }),
        columnHelper.accessor("isMemberStr", {
            header: () => t("isMember", "受講者"),
        }),
        columnHelper.accessor("beginDateStr", {
            header: () => t("beginDate", "開始日"),
        }),
        columnHelper.accessor("endDateStr", {
            header: () => t("endDate", "終了日"),
        }),
    ], [t]);

    const options = useTableOption<TableRowData>({
        sorting: [{
            id: "id",
            desc: false,
        }],
    });

    const table = useTable({ data, columns, options });

    const [filterShown, setFilterShown] = useState(true);
    const filterWidth = filterShown ? 160 : 0;
    const supplementCategories = Array.from(new Set(data.filter(x => !!x.supplementCategory).map(x => x.supplementCategory ?? ""))).toSorted();
    const filterItems = supplementCategories.map(category => {
        const supplements = Array.from(new Set(data.filter(x => x.supplementCategory === category && !!x.supplement).map(x => x.supplement ?? ""))).toSorted();
        return {
            supplementCategory: category,
            supplements: supplements,
        };
    });

    // 選択中のフィルタの表示用
    const columnFilters = table.getState().columnFilters;
    const isAll = columnFilters.length <= 0;
    const selectedCategory = columnFilters.find(filter => filter.id === "supplementCategory")?.value ?? "";
    const selectedSupplement = columnFilters.find(filter => filter.id === "supplement")?.value ?? "";

    const isSelected = table.getIsSomeRowsSelected() || table.getIsAllRowsSelected();
    const { menuProps, openHandler, withClose } = useMenu();

    const bulkEditDialogState = useDialogStateWithData<CourseUser[]>();
    const selectedUsers = table.getSelectedRowModel().rows.map(x => x.original);

    const [expandMap, setExpandMap] = useState<ExpandMap>({});

    const menuIconButton = filterShown ? null : (
        <IconButton onClick={() => setFilterShown(true)}>
            <MenuIcon />
        </IconButton>
    );

    return (
        <Box display="flex">
            <Box width={filterWidth} flexShrink={0} overflow="auto" borderRight={1} borderColor="divider" display={filterShown ? "block" : "none"}>
                <Box display="flex" justifyContent="flex-end">
                    <IconButton onClick={() => setFilterShown(false)}>
                        <ChevronLeftIcon />
                    </IconButton>
                </Box>
                <List dense>
                    <ListItemButton onClick={() => table.setColumnFilters([])} selected={isAll}>
                        <ListItemText>{t("clearFilter", "フィルタ解除")}</ListItemText>
                    </ListItemButton>
                </List>
                {filterItems.length > 0 && (
                    <>
                        <Divider />
                        <List dense>
                            {filterItems.map((category, index) => {
                                const isExpand = category.supplementCategory in expandMap && expandMap[category.supplementCategory];
                                return (
                                    <Box key={index}>
                                        <ListItemButton
                                            onClick={() => {
                                                table.setColumnFilters([{ id: "supplementCategory", value: category.supplementCategory }]);
                                                setExpandMap({
                                                    ...expandMap,
                                                    [category.supplementCategory]: !isExpand,
                                                });
                                            }}
                                            selected={selectedCategory === category.supplementCategory && !selectedSupplement}
                                        >
                                            <ListItemText>{category.supplementCategory}</ListItemText>
                                        </ListItemButton>
                                        {isExpand && category.supplements.length > 0 && (
                                            <List dense sx={{ pl: 2 }}>
                                                {category.supplements.map((supplement, index) => (
                                                    <ListItemButton
                                                        key={index}
                                                        onClick={() => table.setColumnFilters([{ id: "supplementCategory", value: category.supplementCategory }, { id: "supplement", value: supplement }])}
                                                        selected={selectedCategory === category.supplementCategory && selectedSupplement === supplement}
                                                    >
                                                        <ListItemText>{supplement}</ListItemText>
                                                    </ListItemButton>
                                                ))}
                                            </List>
                                        )}
                                    </Box>
                                );
                            })}
                        </List>
                    </>
                )}
            </Box>
            <Box width={`calc(100% - ${filterWidth}px)`} flexGrow={1}>
                <Box>
                    {isSelected ? (
                        <Toolbar disableGutters>
                            {menuIconButton}
                            <Box display="flex" flexGrow={1} gap={1} mr={2} alignItems="center">
                                <Box>{t("selectedRows", "{{count}}件選択中", { count: table.getSelectedRowModel().rows.length })}</Box>
                                <Button variant="outlined" onClick={() => table.resetRowSelection()}>{t("clearSelection", "選択解除")}</Button>
                            </Box>
                            <Button variant="outlined" onClick={openHandler}>{t("action", "操作")}</Button>
                            <Menu {...menuProps}>
                                <MenuItem onClick={withClose(() => bulkEditDialogState.open(selectedUsers))}>
                                    <ListItemIcon><EditIcon /></ListItemIcon>
                                    <ListItemText>{t("bulkEdit", "一括編集")}</ListItemText>
                                </MenuItem>
                            </Menu>
                        </Toolbar>
                    ) : (
                        <Toolbar disableGutters>
                            {menuIconButton}
                            <DebouncedTextField
                                variant="filled"
                                label={t("search", "検索")}
                                size="small"
                                // autoFocus
                                value={table.getState().globalFilter}
                                onChange={table.setGlobalFilter}
                                fullWidth
                            />
                        </Toolbar>
                    )}
                </Box>
                <Box>
                    <MiraCalTable
                        table={table}
                    />
                </Box>
            </Box>
            <BulkEditUserDialog {...bulkEditDialogState} />
        </Box>
    );
};
export default EditUsersTable;
