"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GraphQLResult, graphqlOperation } from "@aws-amplify/api-graphql";
import { UpdateSystemSettingInput, UpdateSystemSettingMutation, UpdateSystemSettingMutationVariables } from "@/API";
import { client } from "@/components/APIClientProvider";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalButton from "@/components/MiraCalButton";
import { updateSystemSetting } from "@/graphql/mutations";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { queryKeys } from "@/services/queryKeys";
import { useListQueries } from "../../hook";

async function graphqlUpdateSystemSetting(input: UpdateSystemSettingInput) {
    const result = await client.graphql(
        graphqlOperation(
            updateSystemSetting,
            {
                input,
            } as UpdateSystemSettingMutationVariables
        )
    ) as GraphQLResult<UpdateSystemSettingMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.updateSystemSetting) { throw new Error("Failed to update SystemSetting"); }
    return result.data.updateSystemSetting;
}

type FormValues = {
    id: string,
    value: string,
};

type EditSystemSettingFormProps = {
    id: string,
};

export const EditSystemSettingForm: FC<EditSystemSettingFormProps> = ({ id }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/system/[id]/EditSystemSetingForm" });

    const queries = useListQueries();
    const systemSetting = useMemo(() => (queries.querySystemSettings.data ?? []).find(x => x.id === id), [queries.querySystemSettings.data, id]);

    const validationSchema = useMemo(() => yup.object().shape({
        id: yup.string().required().default(""),
        value: yup.string().required().default(""),
    }), []);

    const initialValues = useMemo(() => validationSchema.cast({
        id: systemSetting?.id ?? "",
        value: systemSetting?.value ?? "",
    }), [validationSchema, systemSetting]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            return await graphqlUpdateSystemSetting(values);
        },
        onSuccess(_data, _variables, _context) {
            enqueueSnackbar(t("saved", "保存しました。"), { variant: "success" });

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

    if (!systemSetting) {
        return "data not found";
    }

    return (
        <Box maxWidth="sm">
            <Formik<FormValues>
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
                        name="value"
                        label={t("value", "設定値")}
                        type="text"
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
export default EditSystemSettingForm;
