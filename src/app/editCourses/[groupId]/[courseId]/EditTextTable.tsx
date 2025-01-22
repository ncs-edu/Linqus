"use client";

import { FC, useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Box, Button, Divider, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Menu, MenuItem, Toolbar, Tooltip } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import MenuIcon from "@mui/icons-material/Menu";
import AddIcon from "@mui/icons-material/Add";
import PostAddIcon from "@mui/icons-material/PostAdd";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import DeleteIcon from "@mui/icons-material/Delete";
import { createColumnHelper } from "@tanstack/react-table";
import { CourseResource } from "@/API";
import MiraCalSelectCheckboxHeader from "@/components/MiraCalSelectCheckboxHeader";
import MiraCalSelectCheckboxCell from "@/components/MiraCalSelectCheckboxCell";
import MiraCalTable from "@/components/MiraCalTable";
import DebouncedTextField from "@/components/DebouncedTextField";
import { startsWith, useTable, useTableOption } from "@/hooks/table";
import { useDialogStateWithData, useMenu } from "@/hooks/ui";
import { useCourseResource } from "./hook";
import DeleteCourseResourceDialog from "./DeleteCourseResourceDialog";
import Link from "next/link";

type TableRowData = CourseResource & {
    resourceName: string,
};

const columnHelper = createColumnHelper<TableRowData>();

type EditTextTableProps = {

};

export const EditTextTable: FC<EditTextTableProps> = () => {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/EditTextTable" });
    const router = useRouter();
    const [filterShown, setFilterShown] = useState(true);

    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const groupId = group?.id ?? "";
    const courseId = course?.id ?? "";
    const groupName = group?.name ?? "";
    const courseName = course?.name ?? "";
    const data = useMemo(() => courseResource.query.data ?? [], [courseResource.query.data]);

    const tableData = useMemo(() => data.map(x => ({
        ...x,
        resourceName: `${groupName}_${courseName}_${x.name}`,
    })), [data, groupName, courseName]);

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
            header: () => t("name", "名前"),
            filterFn: startsWith,
        }),
        columnHelper.accessor("no", {
            header: () => t("no", "No."),
        }),
    ], [t]);

    const options = useTableOption<TableRowData>({
        sorting: [{
            id: "no",
            desc: false,
        }],
    });

    const table = useTable({ data: tableData, columns, options });
    const [selectedName, setSelectedName] = useState("");

    const expandMap = courseResource.expandMap;
    const setExpandMap = courseResource.setExpandMap;

    const filterWidth = filterShown ? 160 : 0;
    const getFilterList = useCallback((n: number, parent:string) => {
        // 親項目と同じ名前で始まるもののみを抽出
        const filteredNames = (parent !== "" ? data.filter(x => x.name.startsWith(parent)) : data).toSorted((a, b) => a.no.localeCompare(b.no)).map(x => x.name);

        // リストで表示する項目のリスト
        const listData = Array.from(new Set(filteredNames.map(x => {
            const names = x.split("_").slice(n);
            return names.length > 0 ? names[0] : "";
        }))).filter(x => !!x);

        // 表示する項目が無いなら空要素を返す
        if (listData.length === 0) {
            return <></>;
        }

        // リストを返す
        return (
            <List dense sx={{ p: 0, pl: n === 0 ? 0 : 2, m: 0 }}>
                {listData.map((x, i) => {
                    const name = !!parent ? `${parent}_${x}` : x;
                    const isExpand = name in expandMap && expandMap[name];
                    return (
                        <Box key={i}>
                            <ListItemButton
                                onClick={() => {
                                    table.setColumnFilters([{ id: "name", value: name }]);
                                    setSelectedName(name);
                                    setExpandMap({
                                        ...expandMap,
                                        [name]: !isExpand,
                                    });
                                }}
                                selected={selectedName === name}
                            >
                                <ListItemText>{x}</ListItemText>
                            </ListItemButton>
                            {isExpand && getFilterList(n + 1, name)}
                        </Box>
                    );
                })}
            </List>
        );
    }, [data, selectedName, table, expandMap, setExpandMap]);

    const columnFilters = table.getState().columnFilters;
    const isAll = columnFilters.length <= 0;

    const isSelected = table.getIsSomeRowsSelected() || table.getIsAllRowsSelected();
    const { menuProps, openHandler, withClose } = useMenu();

    const deleteDialogState = useDialogStateWithData<CourseResource[]>();
    const selectedCourseResources = table.getSelectedRowModel().rows.map(x => x.original);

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
                    <ListItemButton onClick={() => { table.setColumnFilters([]); setSelectedName(""); }} selected={isAll}>
                        <ListItemText>{t("clearFilter", "フィルタ解除")}</ListItemText>
                    </ListItemButton>
                </List>
                {data.length > 0 && (
                    <>
                        <Divider />
                        {getFilterList(0, "")}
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
                                <MenuItem onClick={withClose(() => deleteDialogState.open(selectedCourseResources))}>
                                    <ListItemIcon><DeleteIcon /></ListItemIcon>
                                    <ListItemText>{t("delete", "削除")}</ListItemText>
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
                            <Link href={`/editCourses/${groupId}/${courseId}/create`}>
                                <Tooltip title={t("create", "新規作成")}>
                                    <IconButton>
                                        <AddIcon />
                                    </IconButton>
                                </Tooltip>
                            </Link>
                            <Link href={`/editCourses/${groupId}/${courseId}/batchCreate`}>
                                <Tooltip title={t("batchCreate", "一括作成")}>
                                    <IconButton>
                                        <PostAddIcon />
                                    </IconButton>
                                </Tooltip>
                            </Link>
                            <Link href={`/editCourses/${groupId}/${courseId}/editUsers`}>
                                <Tooltip title={t("editUsers", "講座受講ユーザー")}>
                                    <IconButton>
                                        <PeopleAltIcon />
                                    </IconButton>
                                </Tooltip>
                            </Link>
                        </Toolbar>
                    )}
                </Box>
                <Box>
                    <MiraCalTable
                        table={table}
                        onRowClick={x => { router.push(`/editCourses/${group?.id}/${course?.id}/${x.id}`); }}
                    />
                </Box>
            </Box>
            <DeleteCourseResourceDialog {...deleteDialogState} onDelete={() => table.resetRowSelection()} />
        </Box>
    );
};
export default EditTextTable;
