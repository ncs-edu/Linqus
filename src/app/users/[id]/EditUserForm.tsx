"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Formik } from "formik";
import * as yup from "yup";
import { Box } from "@mui/material";
import { MiraCalUser } from "@/types/user";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalAutoCompleteTextField from "@/components/MiraCalAutoCompleteTextField";
import MiraCalCheckbox from "@/components/MiraCalCheckbox";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalButton from "@/components/MiraCalButton";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateExtraUserInfoInput } from "@/API";
import { addUserToGroup, adminUpdateUserAttributes, removeUserFromGroup } from "@/services/AdminQueries";
import { useAuthState } from "@/hooks/auth";
import { graphqlUpdateExtraUserInfo } from "@/services/graphql";
import { useMiraCalUsersContext } from "../hook";
import { invalidateMiraCalUserQuery } from "../user";

type EditUserFormProps = {
    id: string,
};

export const EditUserForm: FC<EditUserFormProps> = ({ id }) => {
    const { t } = useTranslation("translation", { keyPrefix: "users/[id]/EditUserForm" });

    const authState = useAuthState();

    const query = useMiraCalUsersContext();
    const data = query.data ?? [];
    const user = data.find(x => x.id === id);

    const validationSchema = useMemo(() => yup.object().shape({
        id: yup.string().required().default(""),
        name: yup.string().required().default(""),
        email: yup.string().required().email().default(""),
        isAdmin: yup.bool().required().default(false).test("isAdmin", t("cannotRemoveFromAdmins", "操作中のユーザーを管理者ではなくすることはできません"), value => {
            if (authState.username === user?.id && user?.isAdmin && !value) {
                return false;
            }
            return true;
        }),
        supplementCategory: yup.string().default(""),
        supplement: yup.string().default(""),
    }), [t, authState.username, user]);

    const supplementCategories = Array.from(new Set(data.filter(x => !!x.supplementCategory).map(x => x.supplementCategory ?? ""))).toSorted()
                                    .map(x => { return { value: x, label: x }});
    const supplements = Array.from(new Set(data.filter(x => !!x.supplement).map(x => x.supplement ?? ""))).toSorted()
                            .map(x => { return { value: x, label: x }});

    const initialValues: MiraCalUser = useMemo(() => validationSchema.cast({
        id: user?.id,
        name: user?.name,
        email: user?.email,
        isAdmin: user?.isAdmin,
        supplementCategory: user?.supplementCategory,
        supplement: user?.supplement,
    }), [validationSchema, user]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(user: MiraCalUser) {
            // cognitoユーザー編集
            await adminUpdateUserAttributes(user);

            // cognitoのグループに追加
            if (user.isAdmin !== initialValues.isAdmin) {
                await removeUserFromGroup(user, initialValues.isAdmin ? "admins" : "users");
                await addUserToGroup(user, user.isAdmin ? "admins" : "users");
            }

            // ExtraUserInfoのデータ編集
            const input: UpdateExtraUserInfoInput = {
                id: user.id,
                supplementCategory: user.supplementCategory ?? "",
                supplement: user.supplement ?? "",
            };
            const updatedExtraUserInfo = await graphqlUpdateExtraUserInfo(input);

            return {
                ...updatedExtraUserInfo,
                name: user.name,
                email: user.email,
                isAdmin: user.isAdmin,
            } as MiraCalUser;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("saved", "保存しました。"), { variant: "success" });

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

    if (data.length === 0) {
        return null;
    }
    if (!user) {
        // TODO ここもっと良い感じにする？ 404でいい？
        return "user not found";
    }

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
                        disabled={true}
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
                            {t("save", "保存")}
                        </MiraCalButton>
                    </MiraCalFormAction>
                </MiraCalForm>
            </Formik>
        </Box>
    );
};
export default EditUserForm;
