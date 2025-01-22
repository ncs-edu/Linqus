"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalAutoCompleteComboBox from "@/components/MiraCalAutoCompleteComboBox";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalButton from "@/components/MiraCalButton";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { useCourseGroupOptions, useListQueries } from "../../hook";
import { graphqlUpdateCourse } from "../operation";
import { queryKeys } from "@/services/queryKeys";

type FormValues = {
    id: string,
    name: string,
    group?: { label?: string, value?: string} | null,
};

type EditCourseFormProps = {
    id: string,
};

export const EditCourseForm: FC<EditCourseFormProps> = ({ id }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/(course)/[id]/EditCourseForm" });

    const queries = useListQueries();
    const course = useMemo(() => (queries.queryCourses.data ?? []).find(x => x.id === id), [queries.queryCourses.data, id]);
    const courseGroup = useMemo(() => (queries.queryCourseGroups.data ?? []).find(x => x.id === course?.groupId), [queries.queryCourseGroups.data, course]);
    const options = useCourseGroupOptions(queries.queryCourseGroups.data);

    const validationSchema = useMemo(() => yup.object().shape({
        id: yup.string().required().default(""),
        name: yup.string().required().default(""),
        group: yup.object().shape({ label: yup.string(), value: yup.string() }).required().test("inputValue", t("inputValue", "値を入力してください"), x => !!x.value),
    }), [t]);

    const initialValues = useMemo(() => validationSchema.cast({
        id: course?.id,
        name: course?.name,
        group: { label: courseGroup?.name, value: courseGroup?.id },
    }), [validationSchema, course, courseGroup]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            const updatedCourse = await graphqlUpdateCourse({
                id: values.id,
                name: values.name,
                groupId: values.group?.value ?? "",
            });
            return updatedCourse;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("saved", "保存しました。"), { variant: "success" });

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllCourses });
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

    if (!course) {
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
                <MiraCalForm>
                    <MiraCalTextField
                        name="id"
                        label={t("id", "ID")}
                        type="text"
                        disabled={true}
                    />
                    <MiraCalTextField
                        name="name"
                        label={t("course", "講座")}
                        type="text"
                    />
                    <MiraCalAutoCompleteComboBox
                        name="group"
                        label={t("courseGroup", "講座分類")}
                        options={options}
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
export default EditCourseForm;
