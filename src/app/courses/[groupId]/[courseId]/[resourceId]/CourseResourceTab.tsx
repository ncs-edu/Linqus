"use client";

import { FC } from "react";
import { useTranslation } from "react-i18next";
import { IconButton, Toolbar } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { CourseResource } from "@/API";
import LinkTabs from "@/components/LinkTabs";
import LinkTab from "@/components/LinkTab";
import { useCourseResource } from "../hook";

type CourseResourceTabProps = {
    data: CourseResource,
};

export const CourseResourceTab: FC<CourseResourceTabProps> = ({
    data,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "courses/[groupId]/[courseId]/[resourceId]/CourseResourceTab" });

    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const groupId = group?.id ?? "";
    const courseId = course?.id ?? "";
    const linkListShown = courseResource.linkListShown;
    const setLinkListShown = courseResource.setLinkListShown;

    return (
        <Toolbar disableGutters>
            {!linkListShown && (
                <IconButton onClick={() => setLinkListShown(true)}>
                    <MenuIcon />
                </IconButton>
            )}
            <LinkTabs>
                {!!data?.textPath && (
                    <LinkTab
                        value={`/courses/${groupId}/${courseId}/${data.id}`}
                        label={t("text", "テキスト")}
                        exact
                    />
                )}
                {!!data?.exercisePath && (
                    <LinkTab
                        value={`/courses/${groupId}/${courseId}/${data.id}/exercise`}
                        label={t("exercise", "問題集")}
                    />
                )}
                {!!data?.sampleCodePath && (
                    <LinkTab
                        value={`/courses/${groupId}/${courseId}/${data.id}/sampleCode`}
                        label={t("sampleCode", "サンプルコード")}
                    />
                )}
                {!!data?.videoPath && (
                    <LinkTab
                        value={`/courses/${groupId}/${courseId}/${data.id}/video`}
                        label={t("video", "解説動画")}
                    />
                )}
            </LinkTabs>
        </Toolbar>
    );
};
export default CourseResourceTab;