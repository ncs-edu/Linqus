"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Formik } from "formik";
import * as yup from "yup";
import { Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { MiraCalUser } from "@/types/user";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalAutoCompleteTextField from "@/components/MiraCalAutoCompleteTextField";
import MiraCalButton from "@/components/MiraCalButton";
import { queryKeys } from "@/services/queryKeys";
import { graphqlUpdateExtraUserInfo } from "@/services/graphql";

type FormValues = {
    supplementCategory: string,
    supplement: string,
};

type BulkEditUserDialogProps = {
    isOpened: boolean,
    close: () => void,
    data: MiraCalUser[] | null,
    users: MiraCalUser[],
};

export const BulkEditUserDialog: FC<BulkEditUserDialogProps> = ({
    isOpened,
    close,
    data,
    users,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "users/BulkEditUserDialog" });

    const supplementCategories = Array.from(
        new Set(users.filter(x => !!x.supplementCategory)
                     .map(x => x.supplementCategory ?? ""))
    ).toSorted().map(x => ({ value: x, label: x }));
    const supplements = Array.from(
        new Set(users.filter(x => !!x.supplement)
                     .map(x => x.supplement ?? ""))
    ).toSorted().map(x => ({ value: x, label: x }));

    const validationSchema = useMemo(() => yup.object().shape({
        supplementCategory: yup.string().default(""),
        supplement: yup.string().default(""),
    }), []);

    const initialValues = useMemo(() => validationSchema.cast({

    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            const updatedExtraUserInfos = await Promise.all((data ?? []).map(user => graphqlUpdateExtraUserInfo({
                id: user.id,
                supplementCategory: values.supplementCategory ?? "",
                supplement: values.supplement ?? "",
            })));
            return updatedExtraUserInfos;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("saved", "保存しました。"), { variant: "success" });

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllExtraUserInfos });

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
                        <MiraCalAutoCompleteTextField
                            name="supplementCategory"
                            label={t("supplementCategory", "補足分類")}
                            options={supplementCategories}
                        />
                        <MiraCalAutoCompleteTextField
                            name="supplement"
                            label={t("supplement", "補足")}
                            options={supplements}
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
