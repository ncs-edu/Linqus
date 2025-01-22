"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalButton from "@/components/MiraCalButton";
import MiraCalAutoCompleteComboBox from "@/components/MiraCalAutoCompleteComboBox";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { useCourseGroupOptions, useListQueries } from "../../hook";
import { graphqlCreateCourse } from "../operation";
import { queryKeys } from "@/services/queryKeys";

type FormValues = {
    name: string,
    group?: { label?: string, value?: string} | null,
};

type CreateCourseFormProps = {
    update: () => void,
};

export const CreateCourseForm: FC<CreateCourseFormProps> = ({ update }) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/(course)/create/CreateCourseForm" });

    const queries = useListQueries();
    const options = useCourseGroupOptions(queries.queryCourseGroups.data);

    const validationSchema = useMemo(() => yup.object().shape({
        name: yup.string().required().default(""),
        group: yup.object().shape({ label: yup.string(), value: yup.string() }).required().test("inputValue", t("inputValue", "値を入力してください"), x => !!x.value),
    }), [t]);

    const initialValues = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            const course = await graphqlCreateCourse({
                name: values.name,
                groupId: values.group?.value ?? "",
            });
            return course;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("courseCreated", "講座を作成しました。"), { variant: "success" });

            // 入力欄を初期化するため、このコンポーネントを再表示する
            update();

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
                            {t("createCourse", "講座作成")}
                        </MiraCalButton>
                    </MiraCalFormAction>
                </MiraCalForm>
            </Formik>
        </Box>
    );
};
export default CreateCourseForm;
