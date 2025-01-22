"use client";

import { FC, RefObject, useCallback, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalButton from "@/components/MiraCalButton";
import { FileUploadState, MiraCalFileUpload } from "@/components/MiraCalFileUpload";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { queryKeys } from "@/services/queryKeys";
import { useCourseResource } from "../hook";
import { CourseResourceOperationParam, createCourseResource } from "../operation";

type FormValues = {
    name: string,
    no: string,
    text: string,
    exercise: string,
    sampleCode: string,
    video: string,
};

type CreateCourseResourceFormProps = {
    update: () => void,
};

export const CreateCourseResourceForm: FC<CreateCourseResourceFormProps> = ({ update }) => {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/create/CreateCourseResourceForm" });

    const courseResource = useCourseResource();
    const group = courseResource.group;
    const course = courseResource.course;
    const groupId = group?.id ?? "";
    const courseId = course?.id ?? "";

    const textFileRef = useRef<HTMLInputElement>(null);
    const exerciseFileRef = useRef<HTMLInputElement>(null);
    const sampleCodeFileRef = useRef<HTMLInputElement>(null);
    const videoFileRef = useRef<HTMLInputElement>(null);

    const validationSchema = useMemo(() => yup.object().shape({
        name: yup.string().required(),
        no: yup.string().required(),
        text: yup.string().required().test("fileRequired", t("selectFile", "ファイルを選択してください"), value => {
            return value === FileUploadState.Upload && !!textFileRef.current?.files && !!textFileRef.current.files[0];
        }),
        exercise: yup.string().required(),
        sampleCode: yup.string().required(),
        video: yup.string().required(),
    }), [t]);

    const initialValues = useMemo(() => ({
        name: "",
        no: "",
        text: FileUploadState.Unchange,
        exercise: FileUploadState.Unchange,
        sampleCode: FileUploadState.Unchange,
        video: FileUploadState.Unchange,
    }), []);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            function getFile(ref: RefObject<HTMLInputElement>) {
                return ref.current?.files && ref.current?.files.length > 0 ? ref.current.files[0] : undefined;
            }
            const param: CourseResourceOperationParam = {
                name: values.name,
                no: values.no,
                courseId,
                text: getFile(textFileRef),
                exercise: getFile(exerciseFileRef),
                sampleCode: getFile(sampleCodeFileRef),
                video: getFile(videoFileRef),
                textState: values.text,
                exerciseState: values.exercise,
                sampleCodeState: values.sampleCode,
                videoState: values.video,
            };
            const ret = await createCourseResource(param);
            return ret;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("saved", "保存しました。"), { variant: "success" });

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlCourseResourcesByCourseId(courseResource.courseId) });

            // フォームを再表示
            update();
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

    const onSubmit = useCallback((values: FormValues) => {
        mutation.mutate(values);
    }, [mutation]);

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
                        label={t("name", "名前")}
                        type="text"
                    />
                    <MiraCalTextField
                        name="no"
                        label={t("no.", "No.")}
                        type="text"
                    />
                    <MiraCalFileUpload
                        name="text"
                        label={t("text", "テキスト")}
                        accept="application/pdf"
                        fileRef={textFileRef}
                    />
                    <MiraCalFileUpload
                        name="exercise"
                        label={t("exercise", "問題集")}
                        accept="application/pdf"
                        fileRef={exerciseFileRef}
                    />
                    <MiraCalFileUpload
                        name="sampleCode"
                        label={t("sampleCode", "サンプルコード")}
                        accept="application/pdf"
                        fileRef={sampleCodeFileRef}
                    />
                    <MiraCalFileUpload
                        name="video"
                        label={t("video", "動画")}
                        accept="video/*"
                        fileRef={videoFileRef}
                    />
                    <MiraCalFormAction>
                        <MiraCalButton
                            variant="contained"
                            type="submit"
                            disabled={mutation.isPending}
                            disabledWhenNotDirty={true}
                        >
                            {t("save", "保存")}
                        </MiraCalButton>
                    </MiraCalFormAction>
                </MiraCalForm>
            </Formik>
        </Box>
    );
};
export default CreateCourseResourceForm;
