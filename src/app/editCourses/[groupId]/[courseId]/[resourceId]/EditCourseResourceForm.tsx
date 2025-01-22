"use client";

import { FC, RefObject, useCallback, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Box } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CourseResource } from "@/API";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalButton from "@/components/MiraCalButton";
import { FileUploadState, MiraCalFileUpload } from "@/components/MiraCalFileUpload";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { queryKeys } from "@/services/queryKeys";
import { CourseResourceOperationParam, updateCourseResource } from "../operation";

type FormValues = {
    id: string,
    name: string,
    no: string,
    text: string,
    exercise: string,
    sampleCode: string,
    video: string,
};

type EditCourseResourceFormProps = {
    courseResource: CourseResource,
    update: () => void,
};

export const EditCourseResourceForm: FC<EditCourseResourceFormProps> = ({ courseResource, update }) => {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/[resourceId]/EditCourseResourceForm" });

    const textFileRef = useRef<HTMLInputElement>(null);
    const exerciseFileRef = useRef<HTMLInputElement>(null);
    const sampleCodeFileRef = useRef<HTMLInputElement>(null);
    const videoFileRef = useRef<HTMLInputElement>(null);

    const validationSchema = useMemo(() => yup.object().shape({
        id: yup.string().required(),
        name: yup.string().required(),
        no: yup.string().required(),
        text: yup.string().required(),
        exercise: yup.string().required(),
        sampleCode: yup.string().required(),
        video: yup.string().required(),
    }), []);

    const initialValues = useMemo(() => ({
        id: courseResource.id,
        name: courseResource.name,
        no: courseResource.no,
        text: FileUploadState.Unchange,
        exercise: FileUploadState.Unchange,
        sampleCode: FileUploadState.Unchange,
        video: FileUploadState.Unchange,
    }), [courseResource]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            function getFile(ref: RefObject<HTMLInputElement>) {
                return ref.current?.files && ref.current?.files.length > 0 ? ref.current.files[0] : undefined;
            }
            const param: CourseResourceOperationParam = {
                id: values.id,
                name: values.name,
                no: values.no,
                courseId: courseResource.courseId,
                text: getFile(textFileRef),
                exercise: getFile(exerciseFileRef),
                sampleCode: getFile(sampleCodeFileRef),
                video: getFile(videoFileRef),
                textState: values.text,
                exerciseState: values.exercise,
                sampleCodeState: values.sampleCode,
                videoState: values.video,
                currentData: courseResource,
            };
            const ret = await updateCourseResource(param);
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

    const onSubmit = useCallback((values: FormValues) => mutation.mutate(values), [mutation]);

    return (
        <Box maxWidth="xl">
            <Formik<FormValues>
                enableReinitialize={true}   // これが無いと保存後にフォーム再表示されたときに古い値が表示されてしまう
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
                        currentFilePath={courseResource.textPath}
                        accept="application/pdf"
                        fileRef={textFileRef}
                    />
                    <MiraCalFileUpload
                        name="exercise"
                        label={t("exercise", "問題集")}
                        currentFilePath={courseResource.exercisePath}
                        accept="application/pdf"
                        fileRef={exerciseFileRef}
                        canDelete={true}
                    />
                    <MiraCalFileUpload
                        name="sampleCode"
                        label={t("sampleCode", "サンプルコード")}
                        currentFilePath={courseResource.sampleCodePath}
                        accept="application/pdf"
                        fileRef={sampleCodeFileRef}
                        canDelete={true}
                    />
                    <MiraCalFileUpload
                        name="video"
                        label={t("video", "動画")}
                        currentFilePath={courseResource.videoPath}
                        accept="video/*"
                        fileRef={videoFileRef}
                        canDelete={true}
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
export default EditCourseResourceForm;
