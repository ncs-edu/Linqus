"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalCheckbox from "@/components/MiraCalCheckbox";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalButton from "@/components/MiraCalButton";
import { MiraCalUser } from "@/types/user";
import { useMutation, useQueryClient  } from "@tanstack/react-query";
import { useEnqueueSnackbar } from "@/hooks/ui";
import MiraCalAutoCompleteTextField from "@/components/MiraCalAutoCompleteTextField";
import { useMiraCalUsersContext } from "../hook";
import { createMiraCalUser, invalidateMiraCalUserQuery } from "../user";

type RegisterUserFormProps = {
    update: () => void,
};

export const RegisterUserForm: FC<RegisterUserFormProps> = ({ update }) => {
    const { t } = useTranslation("translation", { keyPrefix: "users/register/RegisterUserForm" });

    const validationSchema = useMemo(() => yup.object().shape({
        id: yup.string().required().default(""),
        name: yup.string().required().default(""),
        email: yup.string().required().email().default(""),
        isAdmin: yup.bool().required().default(false),
        supplementCategory: yup.string().default(""),
        supplement: yup.string().default(""),
    }), []);

    const initialValues: MiraCalUser = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn: createMiraCalUser,
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("registered", "登録しました。"), { variant: "success" });

            // 入力欄を初期化するため、このコンポーネントを再表示する
            update();

            // ユーザー一覧取得クエリを無効化して再取得されるようにする
            invalidateMiraCalUserQuery(queryClient);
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

    const onSubmit = useCallback((values: MiraCalUser) => mutation.mutate(values), [mutation]);

    const query = useMiraCalUsersContext();
    const data = query.data ?? [];
    const supplementCategories = Array.from(new Set(data.filter(x => !!x.supplementCategory).map(x => x.supplementCategory ?? ""))).toSorted()
                                    .map(x => { return { value: x, label: x }});
    const supplements = Array.from(new Set(data.filter(x => !!x.supplement).map(x => x.supplement ?? ""))).toSorted()
                            .map(x => { return { value: x, label: x }});

    return (
        <Box maxWidth="sm">
            <Formik<MiraCalUser>
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={onSubmit}
            >
                <MiraCalForm>
                    <MiraCalTextField
                        name="id"
                        label={t("id", "ID")}
                        type="text"
                    />
                    <MiraCalTextField
                        name="email"
                        label={t("email", "メールアドレス")}
                        type="email"
                    />
                    <MiraCalTextField
                        name="name"
                        label={t("name", "氏名")}
                        type="text"
                    />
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
                    <MiraCalCheckbox
                        name="isAdmin"
                        label={t("admin", "管理者")}
                    />
                    <MiraCalFormAction>
                        <MiraCalButton
                            variant="contained"
                            type="submit"
                            disabled={mutation.isPending}
                        >
                            {t("register", "登録")}
                        </MiraCalButton>
                    </MiraCalFormAction>
                </MiraCalForm>
            </Formik>
        </Box>
    );
}
export default RegisterUserForm;
