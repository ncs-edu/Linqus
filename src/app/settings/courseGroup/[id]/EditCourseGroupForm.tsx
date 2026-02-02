"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GraphQLResult, graphqlOperation } from "@aws-amplify/api-graphql";
import { UpdateCourseGroupInput, UpdateCourseGroupMutation, UpdateCourseGroupMutationVariables } from "@/API";
import { updateCourseGroup } from "@/graphql/mutations";
import { client } from "@/components/APIClientProvider";
import LinqusForm from "@/components/LinqusForm";
import LinqusTextField from "@/components/LinqusTextField";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { useListQueries } from "../../hook";
import LinqusFormAction from "@/components/LinqusFormAction";
import LinqusButton from "@/components/LinqusButton";
import { queryKeys } from "@/services/queryKeys";

type FormValues = {
    id: string,
    name: string,
};

async function graphqlUpdateCourseGroup(input: UpdateCourseGroupInput) {
    const result = await client.graphql(
        graphqlOperation(
            updateCourseGroup,
            {
                input,
            } as UpdateCourseGroupMutationVariables
        )
    ) as GraphQLResult<UpdateCourseGroupMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.updateCourseGroup) { throw new Error("Failed to update CourseGroup"); }
    return result.data.updateCourseGroup;
}

type EditCourseGroupFormProps = {
    id: string,
};

export const EditCourseGroupForm: FC<EditCourseGroupFormProps> = ({ id }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/courseGroup/[id]/EditCourseGroupForm" });

    const queries = useListQueries();
    const data = queries.queryCourseGroups.data ?? [];
    const courseGroup = data.find(x => x.id === id);

    const validationSchema = useMemo(() => yup.object().shape({
        id: yup.string().required().default(""),
        name: yup.string().required().default(""),
    }), []);

    const initialValues = useMemo(() => validationSchema.cast({
        id: courseGroup?.id,
        name: courseGroup?.name,
    }), [validationSchema, courseGroup]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            const updatedCourseGroup = await graphqlUpdateCourseGroup(values);
            return updatedCourseGroup;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("saved", "保存しました。"), { variant: "success" });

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
    })

    const onSubmit = useCallback((values: FormValues) => mutation.mutate(values), [mutation]);

    if (data.length === 0) {
        return null;
    }
    if (!courseGroup) {
        // TODO ここもっと良い感じにする？ 404でいい？
        return "data not found";
    }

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
                        disabled={true}
                    />
                    <LinqusTextField
                        name="name"
                        label={t("courseGroup", "講座分類")}
                        type="text"
                    />
                    <LinqusFormAction>
                        <LinqusButton
                            variant="contained"
                            type="submit"
                            disabled={mutation.isPending}
                        >
                            {t("save", "保存")}
                        </LinqusButton>
                    </LinqusFormAction>
                </LinqusForm>
            </Formik>
        </Box>
    );
};
export default EditCourseGroupForm;
