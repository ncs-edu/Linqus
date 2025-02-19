"use client";

import { FC, useCallback, useMemo } from "react";
import { Box, Button, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { updatePassword } from "aws-amplify/auth";
import { Formik } from "formik";
import * as yup from "yup";
import MiraCalErrorAlert from "@/components/MiraCalErrorAlert";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalTextField from "@/components/MiraCalTextField";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { useTranslation } from "react-i18next";

type ChangePasswordFormValues = {
    oldPassword: string,
    newPassword: string,
    newPasswordRepeat: string,
};

type ChangePasswordFormProps = {
    update: () => void,
};

export const ChangePasswordForm: FC<ChangePasswordFormProps> = ({ update }) => {
    const { t } = useTranslation("translation", { keyPrefix: "userSettings.ChangePasswordForm" });
    const enqueueSnackbar = useEnqueueSnackbar();

    const validationSchema = useMemo(() => yup.object().shape({
        oldPassword: yup.string().required().min(8).default(""),
        newPassword: yup.string().required().min(8).default(""),
        newPasswordRepeat: yup.string().oneOf([yup.ref("newPassword")], t("newPaswordRepeatNotMatch", "新しいパスワードと同じ値を入力してください")).default(""),
    }), [t]);

    const initialValues: ChangePasswordFormValues = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const mutation = useMutation(({
        async mutationFn({ oldPassword, newPassword}: ChangePasswordFormValues) {
            await updatePassword({ oldPassword, newPassword });
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("passwordChanged", "パスワードを変更しました。"), { variant: "success" });
            update();
        },
        onError(error, variables, context) {
            console.log(error.message);
        },
    }));

    const onSubmit = useCallback((values: ChangePasswordFormValues) => mutation.mutate(values), [mutation]);

    return (
        <Box maxWidth="sm">
            <Typography variant="h6">{t("password", "パスワード")}</Typography>
            <Formik<ChangePasswordFormValues>
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={onSubmit}
            >
                <MiraCalForm>
                    <MiraCalTextField
                        name="oldPassword"
                        label={t("oldPassword", "パスワード")}
                        type="password"
                    />
                    <MiraCalTextField
                        name="newPassword"
                        label={t("newPassword", "新しいパスワード")}
                        type="password"
                    />
                    <MiraCalTextField
                        name="newPasswordRepeat"
                        label={t("newPasswordRepeat", "新しいパスワード(確認用)")}
                        type="password"
                    />
                    <MiraCalErrorAlert error={mutation.error} />
                    <MiraCalFormAction>
                        <Button variant="contained" type="submit" disabled={mutation.isPending}>{t("submit", "パスワードを変更")}</Button>
                    </MiraCalFormAction>
                </MiraCalForm>
            </Formik>
        </Box>
    );
};
export default ChangePasswordForm;
