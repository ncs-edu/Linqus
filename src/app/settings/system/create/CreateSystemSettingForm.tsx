"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { graphqlOperation, GraphQLResult } from "@aws-amplify/api-graphql";
import { CreateSystemSettingInput, CreateSystemSettingMutation, CreateSystemSettingMutationVariables } from "@/API";
import { client } from "@/components/APIClientProvider";
import LinqusForm from "@/components/LinqusForm";
import LinqusTextField from "@/components/LinqusTextField";
import LinqusFormAction from "@/components/LinqusFormAction";
import LinqusButton from "@/components/LinqusButton";
import { createSystemSetting } from "@/graphql/mutations";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { queryKeys } from "@/services/queryKeys";

async function graphqlCreateSystemSetting(input: CreateSystemSettingInput) {
    const result = await client.graphql(
        graphqlOperation(
            createSystemSetting,
            {
                input,
            } as CreateSystemSettingMutationVariables
        )
    ) as GraphQLResult<CreateSystemSettingMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.createSystemSetting) { throw new Error("Failed to create SystemSetting"); }
    return result.data.createSystemSetting;
}

type FormValues = {
    id: string,
    value: string,
};

type CreateSystemSettingFormProps = {
    update: () => void,
};

export const CreateSystemSettingForm: FC<CreateSystemSettingFormProps> = ({ update }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/system/create/CreateSystemSettingForm" });

    const validationSchema = useMemo(() => yup.object().shape({
        id: yup.string().required().default(""),
        value: yup.string().required().default(""),
    }), []);

    const initialValues = useMemo(() => validationSchema.cast({

    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            return await graphqlCreateSystemSetting(values);
        },
        onSuccess(_data, _variables, _context) {
            enqueueSnackbar(t("systemSettingCreated", "システム設定を作成しました。"), { variant: "success" });

            // 入力欄を初期化するため、このコンポーネントを再表示する
            update();

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllSystemSettings });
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
        <Box maxWidth="sm">
            <Formik<FormValues>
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
                        name="value"
                        label={t("value", "設定値")}
                        type="text"
                    />
                    <LinqusFormAction>
                        <LinqusButton
                            variant="contained"
                            type="submit"
                            disabled={mutation.isPending}
                        >
                            {t("createSystemSetting", "システム設定作成")}
                        </LinqusButton>
                    </LinqusFormAction>
                </LinqusForm>
            </Formik>
        </Box>
    );
};
export default CreateSystemSettingForm;
