"use client";

import { FC, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Box, Button, Divider, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Menu, MenuItem, Toolbar, Tooltip } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import MenuIcon from "@mui/icons-material/Menu";
import RefreshIcon from "@mui/icons-material/Refresh";
import GroupAddIcon from "@mui/icons-material/GroupAdd";
import AddIcon from "@mui/icons-material/Add";
import LockResetIcon from "@mui/icons-material/LockReset";
import { createColumnHelper } from "@tanstack/react-table";
import MiraCalSelectCheckboxHeader from "@/components/MiraCalSelectCheckboxHeader";
import MiraCalSelectCheckboxCell from "@/components/MiraCalSelectCheckboxCell";
import { useTable, useTableOption } from "@/hooks/table";
import { MiraCalUser } from "@/types/user";
import { useCommonData, useMiraCalUsersContext } from "./hook";
import MiraCalTable from "@/components/MiraCalTable";
import DebouncedTextField from "@/components/DebouncedTextField";
import { useDialogStateWithData, useMenu } from "@/hooks/ui";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import DeleteUserDialog from "./DeleteUserDialog";
import BulkEditUserDialog from "./BulkEditUsersDialog";
import ResetPasswordDialog from "./ResetPasswordDialog";

type MiraCalUserRow = MiraCalUser & {
    isAdminString: string,
};

const columnHelper = createColumnHelper<MiraCalUserRow>();

type UsersTableProps = {

};

export const UsersTable: FC<UsersTableProps> = () => {
    const { t } = useTranslation("translation", { keyPrefix: "users.UsersTable" });
    const router = useRouter();
    const [filterShown, setFilterShown] = useState(true);

    const query = useMiraCalUsersContext();
    const data = useMemo(() => (query.data ?? []).map(x => { return { ...x, isAdminString: x.isAdmin ? t("isAdmin", "管理者") : "" } as MiraCalUserRow; }), [query.data, t]);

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
        columnHelper.accessor("email", {
            header: () => t("email", "メールアドレス"),
        }),
        columnHelper.accessor("isAdminString", {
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

    const options = useTableOption<MiraCalUserRow>({
        sorting: [{
            id: "id",
            desc: false,
        }],
    });

    const table = useTable({ data, columns, options });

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

    const bulkEditDialogState = useDialogStateWithData<MiraCalUser[]>();
    const deleteDialogState = useDialogStateWithData<MiraCalUser[]>();
    const resetPasswordDialogState = useDialogStateWithData<MiraCalUser[]>();
    const selectedUsers = table.getSelectedRowModel().rows.map(x => x.original);

    const commonData = useCommonData();
    const expandMap = commonData.expandMap;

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
                                                commonData.setExpandMap({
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
                                    <ListItemIcon>
                                        <EditIcon />
                                    </ListItemIcon>
                                    <ListItemText>
                                        {t("bulkEdit", "一括編集")}
                                    </ListItemText>
                                </MenuItem>
                                <MenuItem onClick={withClose(() => resetPasswordDialogState.open(selectedUsers))}>
                                    <ListItemIcon>
                                        <LockResetIcon />
                                    </ListItemIcon>
                                    <ListItemText>
                                        {t("resetPassword", "パスワードリセット")}
                                    </ListItemText>
                                </MenuItem>
                                <MenuItem onClick={withClose(() => deleteDialogState.open(selectedUsers))}>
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
                            <Tooltip title={t("refresh", "更新")}>
                                <span>
                                    <IconButton onClick={() => query.refetch()} disabled={query.isFetching}>
                                        <RefreshIcon />
                                    </IconButton>
                                </span>
                            </Tooltip>
                            <Link href="/users/bulkImport">
                                <Tooltip title={t("bulkImport", "一括取込")}>
                                    <IconButton>
                                        <GroupAddIcon />
                                    </IconButton>
                                </Tooltip>
                            </Link>
                            <Link href="/users/register">
                                <Tooltip title={t("register", "登録")}>
                                    <IconButton>
                                        <AddIcon />
                                    </IconButton>
                                </Tooltip>
                            </Link>
                        </Toolbar>
                    )}
                </Box>
                <Box>
                    <MiraCalTable
                        table={table}
                        onRowClick={user => { router.push(`/users/${user.id}`); }}
                    />
                </Box>
            </Box>
            <BulkEditUserDialog {...bulkEditDialogState} users={data} />
            <DeleteUserDialog {...deleteDialogState} resetRowSelection={() => table.resetRowSelection()} />
            <ResetPasswordDialog {...resetPasswordDialogState} resetRowSelection={() => table.resetRowSelection()} />
        </Box>
    );
};
export default UsersTable;
