"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient  } from "@tanstack/react-query";
import LinqusForm from "@/components/LinqusForm";
import LinqusTextField from "@/components/LinqusTextField";
import LinqusCheckbox from "@/components/LinqusCheckbox";
import LinqusFormAction from "@/components/LinqusFormAction";
import LinqusButton from "@/components/LinqusButton";
import LinqusAutoCompleteTextField from "@/components/LinqusAutoCompleteTextField";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { useGetSystemSetting } from "@/services/graphql";
import { initialPassword } from "@/services/SystemSettingsKey";
import { LinqusUser } from "@/types/user";
import { useLinqusUsersContext } from "../hook";
import { createLinqusUser, invalidateLinqusUserQuery } from "../user";

type RegisterUserFormProps = {
    update: () => void,
};

export const RegisterUserForm: FC<RegisterUserFormProps> = ({ update }) => {
    const { t } = useTranslation("translation", { keyPrefix: "users/register/RegisterUserForm" });
    const qInitialPassword = useGetSystemSetting(initialPassword);

    const validationSchema = useMemo(() => yup.object().shape({
        id: yup.string().required().default(""),
        name: yup.string().required().default(""),
        email: yup.string().required().email().default(""),
        isAdmin: yup.bool().required().default(false),
        supplementCategory: yup.string().default(""),
        supplement: yup.string().default(""),
    }), []);

    const initialValues: LinqusUser = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: LinqusUser) {
            const initialPassword = qInitialPassword.data?.value;
            if (!initialPassword) {
                throw new Error(t("notSetInitialPassword", "初期パスワードが設定されていません。"));
            }
            return await createLinqusUser(values, initialPassword);
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("registered", "登録しました。"), { variant: "success" });

            // 入力欄を初期化するため、このコンポーネントを再表示する
            update();

            // ユーザー一覧取得クエリを無効化して再取得されるようにする
            invalidateLinqusUserQuery(queryClient);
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

    const onSubmit = useCallback((values: LinqusUser) => mutation.mutate(values), [mutation]);

    const query = useLinqusUsersContext();
    const data = query.data ?? [];
    const supplementCategories = Array.from(new Set(data.filter(x => !!x.supplementCategory).map(x => x.supplementCategory ?? ""))).toSorted()
                                    .map(x => { return { value: x, label: x }});
    const supplements = Array.from(new Set(data.filter(x => !!x.supplement).map(x => x.supplement ?? ""))).toSorted()
                            .map(x => { return { value: x, label: x }});

    return (
        <Box maxWidth="sm">
            <Formik<LinqusUser>
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={onSubmit}
            >
                <LinqusForm>
                    <LinqusTextField
                        name="id"
                        label={t("id", "ID")}
                        type="text"
                    />
                    <LinqusTextField
                        name="email"
                        label={t("email", "メールアドレス")}
                        type="email"
                    />
                    <LinqusTextField
                        name="name"
                        label={t("name", "氏名")}
                        type="text"
                    />
                    <LinqusAutoCompleteTextField
                        name="supplementCategory"
                        label={t("supplementCategory", "補足分類")}
                        options={supplementCategories}
                    />
                    <LinqusAutoCompleteTextField
                        name="supplement"
                        label={t("supplement", "補足")}
                        options={supplements}
                    />
                    <LinqusCheckbox
                        name="isAdmin"
                        label={t("admin", "管理者")}
                    />
                    <LinqusFormAction>
                        <LinqusButton
                            variant="contained"
                            type="submit"
                            disabled={mutation.isPending || !qInitialPassword.isFetched}
                        >
                            {t("register", "登録")}
                        </LinqusButton>
                    </LinqusFormAction>
                </LinqusForm>
            </Formik>
        </Box>
    );
}
export default RegisterUserForm;
