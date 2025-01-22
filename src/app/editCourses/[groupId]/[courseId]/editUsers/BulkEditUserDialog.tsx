"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Formik } from "formik";
import * as yup from "yup";
import { Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEnqueueSnackbar } from "@/hooks/ui";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalButton from "@/components/MiraCalButton";
import MiraCalCheckbox from "@/components/MiraCalCheckbox";
import MiraCalTextField from "@/components/MiraCalTextField";
import { graphqlDeleteCourseUserInfo } from "@/services/graphql";
import { queryKeys } from "@/services/queryKeys";
import { useCourseResource } from "../hook";
import { CourseUser } from "./user";
import { graphqlCreateCourseUserInfo, graphqlUpdateCourseUserInfo } from "./operation";

type FormValues = {
    isMember: boolean,
    beginDate: string,
    endDate: string,
};

type BulkEditUserDialogProps = {
    isOpened: boolean,
    close: () => void,
    data: CourseUser[] | null,
};

export const BulkEditUserDialog: FC<BulkEditUserDialogProps> = ({
    isOpened,
    close,
    data,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/editUsers/BulkEditUserDialog" });

    const editCourseData = useCourseResource();
    const courseId = editCourseData.course?.id ?? "";

    const memberData = useMemo(() => (data ?? []).filter(info => !!info.isMember), [data]);

    const validationSchema = useMemo(() => yup.object().shape({
        isMember: yup.boolean().required().default(false),
        beginDate: yup.string().default(""),
        endDate: yup.string().default(""),
    }), []);

    const initialValues = useMemo(() => validationSchema.cast({
        isMember: memberData.length > 0,
        // type="date"のTextFieldには"YYYY-MM-DD"形式の文字列を設定する
        beginDate: memberData.at(0)?.beginDate?.toISOString().substring(0, 10) ?? "",
        endDate: memberData.at(0)?.endDate?.toISOString().substring(0, 10) ?? "",
    }), [validationSchema, memberData]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            if (values.isMember) {
                // 受講者にする
                const ret = await Promise.all((data ?? []).map(info => {
                    if (!!info.infoId) {
                        // 既に受講者の場合、CourseUserInfoを更新
                        return graphqlUpdateCourseUserInfo({
                            id: info.infoId,
                            beginDate: values.beginDate ?? null,
                            endDate: values.endDate ?? null,
                        });
                    } else {
                        // 受講者ではない場合、CourseUserInfoを登録
                        return graphqlCreateCourseUserInfo({
                            userId: info.id,
                            beginDate: values.beginDate ?? null,
                            endDate: values.endDate ?? null,
                            courseId: courseId,
                        });
                    }
                }));
                return ret;
            } else {
                // 受講者ではなくする
                const ret = await Promise.all((data ?? []).filter(info => !!info.infoId).map(info => {
                    return graphqlDeleteCourseUserInfo({
                        id: info.infoId ?? "",
                    })
                }));
                return ret;
            }
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("saved", "保存しました。"), { variant: "success" });

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlCourseUserInfosByCourseId(courseId) });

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
            <DialogTitle>{t("bulkEditUser", "ユーザー一括編集")}</DialogTitle>
            <Formik<FormValues>
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={onSubmit}
            >
                <MiraCalForm disablePadding disableGap>
                    <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <MiraCalCheckbox
                            name="isMember"
                            label={t("isMember", "受講者")}
                        />
                        <MiraCalTextField
                            name="beginDate"
                            label={t("beginDate", "開始日")}
                            type="date"
                        />
                        <MiraCalTextField
                            name="endDate"
                            label={t("endDate", "終了日")}
                            type="date"
                        />
                    </DialogContent>
                    <DialogActions sx={{ p: 3, pt: 0 }}>
                        <MiraCalButton
                            variant="contained"
                            type="submit"
                            disabled={mutation.isPending}
                        >
                            {t("save", "保存")}
                        </MiraCalButton>
                        <MiraCalButton
                            variant="contained"
                            onClick={close}
                        >
                            {t("cancel", "キャンセル")}
                        </MiraCalButton>
                    </DialogActions>
                </MiraCalForm>
            </Formik>
        </Dialog>
    );
};
export default BulkEditUserDialog;
