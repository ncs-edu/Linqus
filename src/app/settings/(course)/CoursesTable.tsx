"use client";

import { FC, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Box, Button, IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Toolbar, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import AddIcon from "@mui/icons-material/Add";
import { createColumnHelper } from "@tanstack/react-table";
import { Course, CourseGroup } from "@/API";
import MiraCalSelectCheckboxHeader from "@/components/MiraCalSelectCheckboxHeader";
import MiraCalSelectCheckboxCell from "@/components/MiraCalSelectCheckboxCell";
import MiraCalTable from "@/components/MiraCalTable";
import DebouncedTextField from "@/components/DebouncedTextField";
import { useTable, useTableOption } from "@/hooks/table";
import { useDialogStateWithData, useMenu } from "@/hooks/ui";
import { useListQueries } from "../hook";
import DeleteCourseDialog from "./DeleteCourseDialog";
import BulkEditCourseDialog from "./BulkEditCourseDialog";

type TableRowData = Course & {
    courseGroupName: string,
};

function getTableRowData(courses: Course[], courseGroups: CourseGroup[]) {
    return courses.map(course => {
        const courseGroup = courseGroups.find(x => x.id === course.groupId);
        return {
            ...course,
            courseGroupName: courseGroup?.name ?? "",
        } as TableRowData;
    });
}

const columnHelper = createColumnHelper<TableRowData>();

type CoursesTableProps = {
};

export const CoursesTable: FC<CoursesTableProps> = ({  }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/(course)/CoursesTable.tsx" });
    const router = useRouter();

    const queries = useListQueries();
    const data = useMemo(() => getTableRowData(queries.queryCourses.data ?? [], queries.queryCourseGroups.data ?? []), [queries]);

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
            header: () => t("course", "講座"),
        }),
        columnHelper.accessor("courseGroupName", {
            header: () => t("courseGroup", "講座分類"),
        }),
    ], [t]);

    const options = useTableOption<TableRowData>({
        sorting: [{
            id: "courseGroupName",
            desc: false,
        }, {
            id: "name",
            desc: false,
        }],
    });

    const table = useTable({ data, columns, options });

    const isSelected = table.getIsSomeRowsSelected() || table.getIsAllRowsSelected();
    const { menuProps, openHandler, withClose } = useMenu();

    const bulkEditDialogState = useDialogStateWithData<Course[]>();
    const deleteDialogState = useDialogStateWithData<Course[]>();
    const selectedCourses = table.getSelectedRowModel().rows.toSorted((a, b) => a.original.name.localeCompare(b.original.name)).map(x => x.original);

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
                                <MenuItem onClick={withClose(() => bulkEditDialogState.open(selectedCourses))}>
                                    <ListItemIcon><EditIcon /></ListItemIcon>
                                    <ListItemText>{t("bulkEdit", "一括編集")}</ListItemText>
                                </MenuItem>
                                <MenuItem onClick={withClose(() => deleteDialogState.open(selectedCourses))}>
                                    <ListItemIcon><DeleteIcon /></ListItemIcon>
                                    <ListItemText>{t("delete", "削除")}</ListItemText>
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
                            <Link href="/settings/create">
                                <Tooltip title={t("createCourse", "講座を追加")}>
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
                    onRowClick={course => router.push(`/settings/${course.id}`, {scroll: true})}
                />
            </Box>
            <BulkEditCourseDialog {...bulkEditDialogState} />
            <DeleteCourseDialog {...deleteDialogState} onDelete={() => table.resetRowSelection()} />
        </Box>
    );
};
export default CoursesTable;
