"use client";

import { FC, PropsWithChildren, useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Box, IconButton, List, ListItemButton, ListItemText } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { CourseResource } from "@/API";
import { useContentsHeight } from "@/hooks/ui";
import { useCourseResource } from "../hook";

type LinkItemProps = {
    parent: string,
    x: string,
    dataList: CourseResource[],
    resourceTypePath: string,
    n: number,
};

const LinkItem: FC<LinkItemProps> = ({
    parent,
    x,
    dataList,
    resourceTypePath,
    n,
}) => {
    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const groupId = group?.id ?? "";
    const courseId = course?.id ?? "";
    const name = !!parent ? `${parent}_${x}` : x;
    const item = dataList.find(a => a.name === name);
    const url = !!item ? `/courses/${groupId}/${courseId}/${item.id}${resourceTypePath}` : "";

    const expandMap = courseResource.expandMap;
    const isExpand = name in expandMap && expandMap[name];

    const router = useRouter();
    const pathname = usePathname();
    const selected = url === pathname;

    return (
        <Box>
            {!!item ? (
                <ListItemButton onClick={() => router.push(url, {scroll: true})} selected={selected}>
                    <ListItemText>{x}</ListItemText>
                </ListItemButton>
            ) : (
                <ListItemButton onClick={() => {
                    courseResource.setExpandMap({
                        ...expandMap,
                        [name]: !isExpand,
                    });
                }}>
                    <ListItemText>{x}</ListItemText>
                </ListItemButton>
            )}
            {isExpand && (
                <LinkList
                    n={n + 1}
                    parent={name}
                    dataList={dataList}
                    resourceTypePath={resourceTypePath}
                />
            )}
        </Box>
    );
};

type LinkListProps = {
    n: number,
    parent: string,
    dataList: CourseResource[],
    resourceTypePath: string,
};

const LinkList: FC<LinkListProps> = ({
    n,
    parent,
    dataList,
    resourceTypePath,
}) => {
    // 親項目と同じ名前で始まるもののみを抽出
    const filteredNames = useMemo(() => (parent !== "" ? dataList.filter(x => x.name.startsWith(parent)) : dataList).toSorted((a, b) => a.no.localeCompare(b.no)), [parent, dataList]);

    // リストで表示する項目のリスト
    const listData = useMemo(() => Array.from(new Set(filteredNames.map(x => {
        const names = x.name.split("_").slice(n);
        const name = names.length > 0 ? names[0] : "";
        return name;
    }))).filter(x => !!x), [filteredNames, n]);

    // 表示する項目が無いなら空要素を返す
    if (listData.length === 0) {
        return null;
    }

    return (
        <List dense sx={{ p: 0, pl: n === 0 ? 0 : 2, m: 0 }}>
            {listData.map((x, i) => (
                <LinkItem
                    key={i}
                    parent={parent}
                    x={x}
                    dataList={dataList}
                    resourceTypePath={resourceTypePath}
                    n={n}
                />
            ))}
        </List>
    );
}

type CourseResourceContentProps = PropsWithChildren & {
    resourceTypePath: string,
    filterFunc: (x: CourseResource) => boolean,
};

export const CourseResourceContent: FC<CourseResourceContentProps> = ({
    children,
    resourceTypePath,
    filterFunc,
}) => {
    const courseResource = useCourseResource();
    const dataList = useMemo(() => courseResource.query.data?.filter(x => filterFunc(x))?.toSorted((a, b) => a.no.localeCompare(b.no)) ?? [], [courseResource.query.data, filterFunc]);
    const linkListShown = courseResource.linkListShown;
    const linkListWidth = linkListShown ? 160 : 0;
    const setLinkListShown = courseResource.setLinkListShown;
    const scrollTopRef = useRef(courseResource.scrollTop);
    const setScrollTop = courseResource.setScrollTop;
    const scrollContainerRef = useRef<HTMLDivElement>();
    // 初期値0に設定しないとスクロール量の維持が上手くいかない
    // 初期値を指定しない場合はcontentsHeight=デフォルト値900で初回レンダリングが実行されて
    // そのタイミングでスクロール量設定のuseEffectが動くので上手くいってないと思われる
    const { contentsHeight, elementRef } = useContentsHeight(0);

    const linkList = useMemo(() => {
        return (
            <LinkList
                n={0}
                parent=""
                dataList={dataList}
                resourceTypePath={resourceTypePath}
            />
        );
    }, [dataList, resourceTypePath]);

    useEffect(() => {
        const scrollContainer = scrollContainerRef.current;

        const handleScroll = () => {
            if (!!scrollContainer) {
                setScrollTop(scrollContainer.scrollTop)
            }
        };

        if (!!scrollContainer) {
            scrollContainer.addEventListener("scroll", handleScroll);
            scrollContainer.scrollTop = scrollTopRef.current;
        }

        return () => {
            if (!!scrollContainer) {
                scrollContainer.removeEventListener("scroll", handleScroll);
            }
        };
    }, [setScrollTop]);

    return (
        <Box display="flex">
            <Box width={linkListWidth} flexShrink={0} borderRight={linkListShown ? 1 : 0} borderColor="divider">
                <Box display="flex" justifyContent="flex-end" ref={elementRef}>
                    <IconButton onClick={() => setLinkListShown(false)}>
                        <ChevronLeftIcon />
                    </IconButton>
                </Box>
                <Box height={contentsHeight} overflow="auto" ref={scrollContainerRef}>
                    {linkList}
                </Box>
            </Box>
            <Box width={`calc(100% - ${linkListWidth}px)`} flexGrow={1}>
                {children}
            </Box>
        </Box>
    );
};
