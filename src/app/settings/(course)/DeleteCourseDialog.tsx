"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, List, ListItem, ListItemText } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Course } from "@/API";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalButton from "@/components/MiraCalButton";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { queryKeys } from "@/services/queryKeys";
import { graphqlCourseResourcesByCourseId, graphqlCourseUserInfosByCourseId, graphqlDeleteCourseUserInfo } from "@/services/graphql";
import { deleteCourseResource } from "@/services/storage";
import { graphqlDeleteCourse } from "./operation";

type FormValues = {
    key: string,
};

type DeleteCourseDialogProps = {
    isOpened: boolean,
    close: () => void,
    data: Course[] | null,

    onDelete: () => void,
};

export const DeleteCourseDialog: FC<DeleteCourseDialogProps> = ({
    isOpened,
    close,
    data,
    onDelete,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/(course)/DeleteCourseDialog" });

    const validationSchema = useMemo(() => yup.object().shape({
        key: yup.string().required().default("").oneOf<string>(["delete completely"], t("inputDelete", "「delete completely」を入力してください。")),
    }), [t]);

    const initialValues: FormValues = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            const deletedCourses = [];
            for(const course of (data ?? [])) {
                // 対応するCourseResourceを削除する(storageのファイルはdeleteCourseResource()の中で削除される)
                const courseResources = await graphqlCourseResourcesByCourseId(course.id);
                const deletedCourseResources = [];
                for(const x of courseResources) {
                    deletedCourseResources.push(await deleteCourseResource(x));
                }

                // 対応するCourseUserInfoを削除する
                const courseUserInfos = await graphqlCourseUserInfosByCourseId(course.id);
                const deletedCourseUserInfos = await Promise.all(courseUserInfos.map(x => graphqlDeleteCourseUserInfo({ id: x.id })));

                // Courseを削除する
                const deletedCourse = await graphqlDeleteCourse({ id: course.id });

                deletedCourses.push({
                    deletedCourseResources,
                    deletedCourseUserInfos,
                    deletedCourse,
                });
            }
            return deletedCourses;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("courseDeleted", "講座を削除しました。"), { variant: "success" });

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllCourses });

            // CourseResourceとCourseUserInfoもクエリを無効化する
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllCourseResources });
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllCourseUserInfo });

            onDelete();

            // ダイアログを閉じる
            close();
        },
        onError(error, variables, context) {
            if (!!error.message) {
                enqueueSnackbar(error.message, { variant: "error" });
                return;
            }

            // Error型以外でエラーが飛んでくる場合に対応
            const tmp = error as any;
            for(const e of tmp.errors) {
                enqueueSnackbar(e.message, { variant: "error" });
            }
        },
    });

    const onSubmit = useCallback((values: FormValues) => mutation.mutate(values), [mutation]);

    return (
        <Dialog fullWidth maxWidth="sm" open={isOpened} onClose={close}>
            <DialogTitle>{t("deleteCourse", "講座削除")}</DialogTitle>
            <Formik<FormValues>
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={onSubmit}
            >
                <MiraCalForm disablePadding disableGap>
                    <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <DialogContentText>
                            {t("deletionDescription", "次の講座が削除されます。")}
                        </DialogContentText>
                        <List dense>
                            {data?.map(x => (
                                <ListItem key={x.id}>
                                    <ListItemText>{x.name}</ListItemText>
                                </ListItem>
                            ))}
                        </List>
                        <DialogContentText>
                            {t("deletionWarning", "削除を実行すると、講座に含まれるリソースファイル、誰が受講しているか、受講期間はいつからいつまでか、などの選択中の講座に関連するデータがすべて削除されます。元に戻すことはできません。")}
                        </DialogContentText>
                        <DialogContentText>
                            {t("pushDeleteButton", "選択中の{{count}}件の講座を削除するには「delete completely」を入力してから削除ボタンを押してください。", { count: data?.length })}
                        </DialogContentText>
                        <MiraCalTextField
                            name="key"
                            type="text"
                        />
                    </DialogContent>
                    <DialogActions sx={{ p: 3, pt: 0 }}>
                        <MiraCalButton
                            variant="contained"
                            type="submit"
                            disabled={mutation.isPending}
                        >
                            {t("delete", "削除")}
                        </MiraCalButton>
                        <MiraCalButton
                            variant="contained"
                            onClick={close}
                            disabled={mutation.isPending}
                        >
                            {t("cancel", "キャンセル")}
                        </MiraCalButton>
                    </DialogActions>
                </MiraCalForm>
            </Formik>
        </Dialog>
    );
};
export default DeleteCourseDialog;
