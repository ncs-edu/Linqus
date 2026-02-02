"use client";

import { FC, useCallback, useMemo, useState } from "react";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Formik } from "formik";
import * as yup from "yup";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LinqusUser } from "@/types/user";
import LinqusForm from "@/components/LinqusForm";
import LinqusTextField from "@/components/LinqusTextField";
import LinqusButton from "@/components/LinqusButton";
import LinqusLinearProgressWithLabel from "@/components/LinqusLinearProgressWithLabel";
import { useAuthState } from "@/hooks/auth";
import { deleteLinqusUser, invalidateLinqusUserQuery } from "./user";

type FormValues = {
    key: string,
};

type DeleteUserDialogProps = {
    isOpened: boolean,
    close: () => void,
    data: LinqusUser[] | null,

    resetRowSelection: () => void,
};

export const DeleteUserDialog: FC<DeleteUserDialogProps> = ({ isOpened, close, data, resetRowSelection }) => {
    const { t } = useTranslation("translation", { keyPrefix: "users/DeleteUserDialog" });
    const authState = useAuthState();
    const includeOperatingUser = !!data && data.findIndex(x => x.id === authState.username) >= 0;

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
            // Promise.allで並列処理すると大量データの場合にネットワークエラーが発生するので、1件ずつ処理する
            //const deletedUsers = await Promise.all((data ?? []).map(user => deleteLinqusUser(user)));
            setTotalCount((data ?? []).length);
            setCurrentCount(0);
            const deletedUsers = [];
            for(const user of (data ?? [])) {
                deletedUsers.push(await deleteLinqusUser(user));
                setCurrentCount(x => x + 1);
            }
            return deletedUsers;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("userDeleted", "ユーザーを削除しました。"), { variant: "success" });

            // ユーザー一覧取得クエリを無効化して再取得されるようにする
            invalidateLinqusUserQuery(queryClient);

            // テーブルの行選択をリセット
            resetRowSelection();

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
            <DialogTitle>{t("deleteUser", "ユーザー削除")}</DialogTitle>
            <Formik<FormValues>
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={onSubmit}
            >
                <LinqusForm disablePadding disableGap>
                    <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <DialogContentText>
                            {includeOperatingUser ? (
                                t("cannotDeleteOperatingUser", "操作中のユーザーを削除することはできません。")
                            ) : (
                                t("pushDeleteButton", "選択中の{{count}}件のユーザーを削除するには「delete」を入力してから削除ボタンを押してください。", { count: data?.length })
                            )}
                        </DialogContentText>
                        <LinqusTextField
                            name="key"
                            type="text"
                            disabled={includeOperatingUser}
                        />
                        {mutation.isPending && (
                            <LinqusLinearProgressWithLabel value={progressValue} label={progressLabel} />
                        )}
                    </DialogContent>
                    <DialogActions sx={{ p: 3, pt: 0 }}>
                        <LinqusButton
                            variant="contained"
                            type="submit"
                            disabled={includeOperatingUser || mutation.isPending}
                        >
                            {t("delete", "削除")}
                        </LinqusButton>
                        <LinqusButton
                            variant="contained"
                            onClick={close}
                        >
                            {t("cancel", "キャンセル")}
                        </LinqusButton>
                    </DialogActions>
                </LinqusForm>
            </Formik>
        </Dialog>
    );
};
export default DeleteUserDialog;
