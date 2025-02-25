"use client";

import { FC, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import MiraCalLinearProgressWithLabel from "@/components/MiraCalLinearProgressWithLabel";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { MiraCalUser } from "@/types/user";
import { adminSetUserPassword } from "@/services/AdminQueries";
import { useGetSystemSetting } from "@/services/graphql";
import { initialPassword } from "@/services/SystemSettingsKey";

type ResetPasswordDialogProps = {
    isOpened: boolean,
    close: () => void,
    data: MiraCalUser[] | null,
    resetRowSelection: () => void,
};

export const ResetPasswordDialog: FC<ResetPasswordDialogProps> = ({
    isOpened,
    close,
    data,
    resetRowSelection,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "users/ResetPasswordDialog" });
    const qInitialPassword = useGetSystemSetting(initialPassword);

    const [totalCount, setTotalCount] = useState(1);
    const [currentCount, setCurrentCount] = useState(0);
    const progressValue = 100.0 * currentCount / totalCount;
    const progressLabel = `${currentCount}/${totalCount}`;

    const enqueueSnackbar = useEnqueueSnackbar();
    const mutation = useMutation({
        async mutationFn() {
            const initialPassword = qInitialPassword.data?.value;
            if (!initialPassword) {
                throw new Error(t("notSetInitialPassword", "初期パスワードが設定されていません。"));
            }

            const users = data ?? [];
            setTotalCount(users.length);
            setCurrentCount(0);
            for(const user of users) {
                await adminSetUserPassword(user, initialPassword);
                setCurrentCount(x => x + 1);
            }
        },
        onSuccess(_data, _variables, _context) {
            enqueueSnackbar(t("successMessage", "選択したユーザーのパスワードをリセットしました。"), { variant: "success" });

            // テーブルの行選択をリセット
            resetRowSelection();

            // ダイアログを閉じる
            close();
        },
        onError(error, _variables, _context) {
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

    return (
        <Dialog fullWidth maxWidth="sm" open={isOpened} onClose={close}>
            <DialogTitle>{t("resetPassword", "パスワードリセット")}</DialogTitle>
            <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <DialogContentText>
                    {t("description", "選択したユーザーのパスワードを初期パスワードにリセットします。")}
                </DialogContentText>
                {mutation.isPending && (
                    <MiraCalLinearProgressWithLabel value={progressValue} label={progressLabel} />
                )}
            </DialogContent>
            <DialogActions sx={{ p: 3, pt: 0 }}>
                <Button
                    variant="contained"
                    onClick={() => mutation.mutate()}
                    disabled={mutation.isPending}
                >
                    {t("resetPassword", "パスワードリセット")}
                </Button>
                <Button
                    variant="contained"
                    onClick={close}
                >
                    {t("cancel", "キャンセル")}
                </Button>
            </DialogActions>

        </Dialog>
    )
};
export default ResetPasswordDialog;
