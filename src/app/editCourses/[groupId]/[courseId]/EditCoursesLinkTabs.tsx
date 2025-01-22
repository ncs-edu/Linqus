"use client";

import { FC } from "react";
import { useTranslation } from "react-i18next";
import { Box, BoxProps } from "@mui/material";
import LinkTab from "@/components/LinkTab";
import LinkTabs from "@/components/LinkTabs";

type EditCoursesLinkTabsProps = BoxProps & {
    groupId: string,
    courseId: string,
};

export const EditCoursesLinkTabs: FC<EditCoursesLinkTabsProps> = ({ groupId, courseId, ...props }) => {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/EditCoursesLinkTabs" });
    return (
        <Box pt={1} {...props}>
            <LinkTabs>
                <LinkTab
                    value={`/editCourses/${groupId}/${courseId}`}
                    label={t("text", "テキスト")}
                    exact
                />
                <LinkTab
                    value={`/editCourses/${groupId}/${courseId}/exercise`}
                    label={t("exercise", "問題集")}
                />
                <LinkTab
                    value={`/editCourses/${groupId}/${courseId}/sampleCode`}
                    label={t("sampleCode", "サンプルコード")}
                />
                <LinkTab
                    value={`/editCourses/${groupId}/${courseId}/video`}
                    label={t("video", "解説動画")}
                />
            </LinkTabs>
        </Box>
    );
};
export default EditCoursesLinkTabs;
