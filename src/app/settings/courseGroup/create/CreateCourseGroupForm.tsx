"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GraphQLResult } from "aws-amplify/api";
import { graphqlOperation } from "@aws-amplify/api-graphql";
import { createCourseGroup } from "@/graphql/mutations";
import { CreateCourseGroupInput, CreateCourseGroupMutation, CreateCourseGroupMutationVariables } from "@/API";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { client } from "@/components/APIClientProvider";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalButton from "@/components/MiraCalButton";
import { queryKeys } from "@/services/queryKeys";

async function graphqlCreateCourseGroup(input: CreateCourseGroupInput) {
    const result = await client.graphql(
        graphqlOperation(
            createCourseGroup,
            {
                input,
            } as CreateCourseGroupMutationVariables
        )
    ) as GraphQLResult<CreateCourseGroupMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.createCourseGroup) { throw new Error("Failed to create CourseGroup"); }
    return result.data.createCourseGroup;
}

type FormValues = {
    name: string,
}

type CreateCourseGroupFormProps = {
    update: () => void,
};

export const CreateCourseGroupForm: FC<CreateCourseGroupFormProps> = ({ update }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/courseGroup/create/CreateCourseGroupForm" });

    const validationSchema = useMemo(() => yup.object().shape({
        name: yup.string().required().default(""),
    }), []);

    const initialValues = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            const courseGroup = await graphqlCreateCourseGroup(values);
            return courseGroup;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("courseGroupCreated", "講座分類を作成しました。"), { variant: "success" });

            // 入力欄を初期化するため、このコンポーネントを再表示する
            update();

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllCourseGroups });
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
                <MiraCalForm>
                    <MiraCalTextField
                        name="name"
                        label={t("courseGroup", "講座分類")}
                        type="text"
                    />
                    <MiraCalFormAction>
                        <MiraCalButton
                            variant="contained"
                            type="submit"
                            disabled={mutation.isPending}
                        >
                            {t("createCourseGroup", "講座分類作成")}
                        </MiraCalButton>
                    </MiraCalFormAction>
                </MiraCalForm>
            </Formik>
        </Box>
    );
};
export default CreateCourseGroupForm;
