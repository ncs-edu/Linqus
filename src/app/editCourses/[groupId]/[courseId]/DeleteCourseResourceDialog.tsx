"use client";

import { FC, useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CourseResource } from "@/API";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalButton from "@/components/MiraCalButton";
import { MiraCalLinearProgressWithLabel } from "@/components/MiraCalLinearProgressWithLabel";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { queryKeys } from "@/services/queryKeys";
import { deleteCourseResource } from "@/services/storage";
import { useCourseResource } from "./hook";

type FormValues = {
    key: string,
};

type DeleteCourseResourceDialogProps = {
    isOpened: boolean,
    close: () => void,
    data: CourseResource[] | null,

    onDelete: () => void,
};

export const DeleteCourseResourceDialog: FC<DeleteCourseResourceDialogProps> = ({
    isOpened,
    close,
    data,
    onDelete,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/DeleteCourseResourceDialog" });

    const editCourseData = useCourseResource();
    const courseId = editCourseData.courseId;

    const validationSchema = useMemo(() => yup.object().shape({
        key: yup.string().required().default("").oneOf<string>(["delete"], t("inputDelete", "「delete」を入力してください。")),
    }), [t]);

    const initialValues: FormValues = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const [totalCount, setTotalCount] = useState(1);
    const [currentCount, setCurrentCount] = useState(0);
    const progressValue = 100.0 * currentCount / totalCount;
    const progressLabel = `${currentCount}/${totalCount}`;

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            setTotalCount((data ?? []).length);
            setCurrentCount(0);
            const deletedCourseResources = [];
            for(const x of (data ?? [])) {
                deletedCourseResources.push(await deleteCourseResource(x));
                setCurrentCount(x => x + 1);
            }
            return deletedCourseResources;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("resourceDeleted", "リソースを削除しました。"), { variant: "success" });

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlCourseResourcesByCourseId(courseId) });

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
            <DialogTitle>{t("deleteText", "テキスト削除")}</DialogTitle>
            <Formik<FormValues>
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={onSubmit}
            >
                <MiraCalForm disablePadding disableGap>
                    <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <DialogContentText>
                            {t("pushDeleteButton", "選択中の{{count}}件のデータを削除するには「delete」を入力してから削除ボタンを押してください。", { count: data?.length })}
                        </DialogContentText>
                        <MiraCalTextField
                            name="key"
                            type="text"
                        />
                        {mutation.isPending && (
                            <MiraCalLinearProgressWithLabel value={progressValue} label={progressLabel} />
                        )}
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
export default DeleteCourseResourceDialog;
