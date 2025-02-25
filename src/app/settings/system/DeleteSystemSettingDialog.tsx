"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Formik } from "formik";
import * as yup from "yup";
import { graphqlOperation, GraphQLResult } from "@aws-amplify/api-graphql";
import { DeleteSystemSettingInput, DeleteSystemSettingMutation, DeleteSystemSettingMutationVariables, SystemSetting } from "@/API";
import { client } from "@/components/APIClientProvider";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalButton from "@/components/MiraCalButton";
import { deleteSystemSetting } from "@/graphql/mutations";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { queryKeys } from "@/services/queryKeys";

async function graphqlDeleteSystemSetting(input: DeleteSystemSettingInput) {
    const result = await client.graphql(
        graphqlOperation(
            deleteSystemSetting,
            {
                input,
            } as DeleteSystemSettingMutationVariables
        )
    ) as GraphQLResult<DeleteSystemSettingMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.deleteSystemSetting) { throw new Error("Failed to delete SystemSetting"); }
    return result.data.deleteSystemSetting;
}

type FormValues = {
    key: string,
};

type DeleteSystemSettingDialogProps = {
    isOpened: boolean,
    close: () => void,
    data: SystemSetting[] | null,

    onDelete: () => void,
};

export const DeleteSystemSettingDialog: FC<DeleteSystemSettingDialogProps> = ({
    isOpened,
    close,
    data,
    onDelete,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/system/DeleteSystemSettingDialog" });

    const validationSchema = useMemo(() => yup.object().shape({
        key: yup.string().required().default("").oneOf<string>(["delete"], t("inputDelete", "「delete」を入力してください。")),
    }), [t]);

    const initialValues = useMemo(() => validationSchema.cast({

    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(_values: FormValues) {
            return await Promise.all((data ?? []).map(x => graphqlDeleteSystemSetting({ id: x.id })));
        },
        onSuccess(_data, _variables, _context) {
            enqueueSnackbar(t("systemSettingDeleted", "システム設定を削除しました。"), { variant: "success" });

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllSystemSettings });

            onDelete();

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
    })

    const onSubmit = useCallback((values: FormValues) => mutation.mutate(values), [mutation]);

    return (
        <Dialog fullWidth maxWidth="sm" open={isOpened} onClose={close}>
            <DialogTitle>{t("deleteSystemSetting", "システム設定削除")}</DialogTitle>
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
                        >
                            {t("cancel", "キャンセル")}
                        </MiraCalButton>
                    </DialogActions>
                </MiraCalForm>
            </Formik>
        </Dialog>
    );
};
export default DeleteSystemSettingDialog;
