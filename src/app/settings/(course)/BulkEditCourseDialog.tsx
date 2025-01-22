"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Course } from "@/API";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalButton from "@/components/MiraCalButton";
import MiraCalAutoCompleteComboBox from "@/components/MiraCalAutoCompleteComboBox";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { useCourseGroupOptions, useListQueries } from "../hook";
import { graphqlUpdateCourse } from "./operation";
import { queryKeys } from "@/services/queryKeys";

type FormValues = {
    group?: { label?: string, value?: string} | null,
};

type BulkEditCourseDialogProps = {
    isOpened: boolean,
    close: () => void,
    data: Course[] | null,
};

export const BulkEditCourseDialog: FC<BulkEditCourseDialogProps> = ({
    isOpened,
    close,
    data,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/(course)/BulkEditCourseDialog" });

    const queries = useListQueries();
    const options = useCourseGroupOptions(queries.queryCourseGroups.data);

    const validationSchema = useMemo(() => yup.object().shape({
        group: yup.object().shape({ label: yup.string(), value: yup.string() }).required().test("inputValue", t("inputValue", "値を入力してください"), x => !!x.value),
    }), [t]);

    const initialValues = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            const updatedCourses = await Promise.all((data ?? []).map(course => graphqlUpdateCourse({
                id: course.id,
                groupId: values.group?.value ?? "",
            })));
            return updatedCourses;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("saved", "保存しました。"), { variant: "success" });

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllCourses });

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
            <DialogTitle>{t("bulkEditCourse", "講座一括編集")}</DialogTitle>
            <Formik<FormValues>
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={onSubmit}
            >
                <MiraCalForm disablePadding disableGap>
                    <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <MiraCalAutoCompleteComboBox
                            name="group"
                            label={t("courseGroup", "講座分類")}
                            options={options}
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
export default BulkEditCourseDialog;
