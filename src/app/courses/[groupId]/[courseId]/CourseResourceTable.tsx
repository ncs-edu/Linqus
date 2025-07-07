"use client";

import { FC, useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";
import { Box, Divider, IconButton, List, ListItemButton, ListItemText, Toolbar } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import MenuIcon from "@mui/icons-material/Menu";
import { createColumnHelper } from "@tanstack/react-table";
import { CourseResource } from "@/API";
import { startsWith, useTable, useTableOption } from "@/hooks/table";
import DebouncedTextField from "@/components/DebouncedTextField";
import MiraCalTable from "@/components/MiraCalTable";
import { useCourseResource } from "./hook";

type TableRowData = CourseResource & {
    resourceName: string,
};

const columnHelper = createColumnHelper<TableRowData>();

type CourseResourceTableProps = {

};

export const CourseResourceTable: FC<CourseResourceTableProps> = () => {
    const { t } = useTranslation("translation", { keyPrefix: "courses/[groupId]/[courseId]/CourseResourceTable" });
    const router = useRouter();
    const [filterShown, setFilterShown] = useState(false);

    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const groupName = group?.name ?? "";
    const courseName = course?.name ?? "";
    const data = useMemo(() => courseResource.query.data ?? [], [courseResource.query.data]);

    const tableData = useMemo(() => data.map(x => ({
        ...x,
        resourceName: `${groupName}_${courseName}_${x.name}`,
    })).toSorted((a, b) => a.no.localeCompare(b.no)), [data, groupName, courseName]);

    const columns = useMemo(() => [
        columnHelper.accessor("name", {
            header: () => t("name", "名前"),
            filterFn: startsWith,
            //enableSorting: false,
        }),
        // columnHelper.accessor("no", {
        //     header: () => t("no", "No."),
        //     enableSorting: true,
        //     enableHiding: true,
        //     enableColumnFilter: false,
        //     enableGlobalFilter: false,
        //     size: 0,
        //     maxSize: 0,
        //     minSize: 0,
        // }),
    ], [t]);

    const options = useTableOption<TableRowData>({
        // sorting: [{
        //     id: "no",
        //     desc: false,
        // }],
    });

    const table = useTable({ data: tableData, columns, options });
    const [selectedName, setSelectedName] = useState("");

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
            <List dense sx={{ pl: (n * 2) }}>
                {listData.map(x => {
                    const name = !!parent ? `${parent}_${x}` : x;
                    return (
                        <Box key={name}>
                            <ListItemButton
                                onClick={() => {
                                    table.setColumnFilters([{ id: "name", value: name }]);
                                    setSelectedName(name);
                                }}
                                selected={selectedName === name}
                            >
                                <ListItemText>{x}</ListItemText>
                            </ListItemButton>
                            {selectedName.startsWith(name) && getFilterList(n + 1, name)}
                        </Box>
                    );
                })}
            </List>
        );
    }, [data, selectedName, table]);

    const columnFilters = table.getState().columnFilters;
    const isAll = columnFilters.length <= 0;

    return (
        <Box display="flex">
            {filterShown && (
                <Box width={filterWidth} flexShrink={0} overflow="auto" borderRight={1} borderColor="divider">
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
            )}
            <Box width={`calc(100% - ${filterWidth}px)`} flexGrow={1}>
                <Box>
                    <Toolbar disableGutters>
                        {!filterShown && (
                            <IconButton aria-label="show filter" onClick={() => setFilterShown(true)}>
                                <MenuIcon />
                            </IconButton>
                        )}
                        <DebouncedTextField
                            variant="filled"
                            label={t("search", "検索")}
                            size="small"
                            value={table.getState().globalFilter}
                            onChange={table.setGlobalFilter}
                            fullWidth
                        />
                    </Toolbar>
                </Box>
                <Box>
                    <MiraCalTable
                        table={table}
                        onRowClick={x => { router.push(`/courses/${group?.id}/${course?.id}/${x.id}`, {scroll: true}); }}
                    />
                </Box>
            </Box>
        </Box>
    );
};
export default CourseResourceTable;
