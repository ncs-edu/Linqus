"use client";

import { ChangeEvent, FC, useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, Box, Button, Typography, styled } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { fileTypeFromBlob } from "file-type";
import { basename, extname } from "path";
import { CourseResource } from "@/API";
import { FileUploadState } from "@/components/MiraCalFileUpload";
import { MiraCalLinearProgressWithLabel } from "@/components/MiraCalLinearProgressWithLabel";
import { useEnqueueSnackbar, useUpdatedAt } from "@/hooks/ui";
import { queryKeys } from "@/services/queryKeys";
import { useCourseResource } from "../hook";
import { createCourseResource, CourseResourceOperationParam, updateCourseResource } from "../operation";

const VisuallyHiddenInput = styled("input")({
    clip: "rect(0 0 0 0)",
    clipPath: "inset(50%)",
    height: 1,
    overflow: "hidden",
    position: "absolute",
    bottom: 0,
    left: 0,
    whiteSpace: "nowrap",
    width: 1,
});

const ResourceType = {
    Text: "テキスト",
    Exercise: "問題集",
    SampleCode: "サンプルコード",
    Video: "動画",
} as const;
const validResourceType = Object.values(ResourceType) as string[];

type FileExt = File & {
    error?: string,
    error2?: string,
    isInvalid?: boolean,
    isReplace?: boolean,
    resourceType?: string,
    resourceNo?: string,
    resourceName?: string,
    resourceId?: string,
};

type FileUploadFormProps = {
    update: () => void,
    data: CourseResource[],
};

export const BatchCreateForm: FC<FileUploadFormProps> = ({ update, data }) => {
    const { t } = useTranslation("translation", { keyPrefix: "editCourses/[groupId]/[courseId]/batchCreate/BatchCreateForm" });

    const courseResource = useCourseResource();
    const courseId = courseResource.courseId;
    const group = courseResource.group;
    const course = courseResource.course;

    const [files, setFiles] = useState<FileExt[]>([]);
    const [updatedAt, updateKey] = useUpdatedAt("input");

    const checkNextFiles = useCallback((nextFiles: FileExt[]) => {
        for(const file of nextFiles) {
            file.error2 = "";

            // 新規登録で、リソース名が一致するがNoが一致しないものがあるかチェック
            if (!file.resourceId) {
                const found = nextFiles.find(x => x.resourceName === file.resourceName && x.resourceNo !== file.resourceNo);
                if (!!found) {
                    file.error2 = t("invalidNo3", "名前が一致するがNoが一致しないリソースが存在する");
                    continue;
                }
            }

            // 新規登録で、テキストではない場合、対応するテキストがあるかチェック
            if (!file.resourceId && !!file.resourceType && file.resourceType !== ResourceType.Text) {
                const found = nextFiles.find(x => x.resourceName === file.resourceName && x.resourceNo === file.resourceNo && x.resourceType === ResourceType.Text);
                if (!found) {
                    file.error2 = t("textNotExists", "対応するテキストが存在しない");
                    continue;
                }
            }
        }

        // エラーメッセージが設定されているものは不正
        for(const file of nextFiles) {
            file.isInvalid = !!(file.error ?? file.error2);
        }
    }, [t]);

    const fileSelected = useCallback(async (e: ChangeEvent<HTMLInputElement>) => {
        const fileMap = new Map(files.map(x => ([x.name, x])));

        const newFiles: FileExt[] = e.target.files ? Array.from(e.target.files) : [];
        for(const file of newFiles) {
            fileMap.set(file.name, file);

            // ファイル名のチェック
            // ファイル名は タイプ_任意の文字列_no_リソース名(_で階層分けして良い).拡張子 とする
            const ext = extname(file.name).toLowerCase();
            const fileNameWithoutExtension = basename(file.name, ext);
            const fileParts = fileNameWithoutExtension.split("_");
            if (fileParts.length < 4) {
                file.error = t("invalidFileName", "ファイル名が不正");
                continue;
            }

            // タイプのチェック
            const resourceType = fileParts[0];
            if (!validResourceType.includes(resourceType)) {
                file.error = t("invalidResourceType", "リソースタイプが不正");
                continue;
            }
            file.resourceType = resourceType;

            // ファイル内容のチェック
            const fileType = await fileTypeFromBlob(file);
            if (resourceType === ResourceType.Video) {
                if (!fileType?.mime.startsWith("video/")) {
                    file.error = t("notVideo", "ファイルが動画ではない");
                    continue;
                }
            } else {
                if(fileType?.mime !== "application/pdf") {
                    file.error = t("notPDF", "ファイルがPDFではない");
                    continue;
                }
            }

            // 連番が整数かどうかチェック
            const resourceNo = fileParts[2];
            const num = Number.parseFloat(resourceNo);
            if (isNaN(num) || !isFinite(num) || Math.floor(num) !== num) {
                file.error = t("invalidNo", "Noが不正");
                continue;
            }
            file.resourceNo = resourceNo;

            // 既に登録されているファイルかどうかチェック
            file.resourceName = fileParts.slice(3).join("_");
            const found = data.find(x => x.name == file.resourceName);
            if (!!found) {
                if (found.no !== file.resourceNo) {
                    file.error = t("invalidNo2", "Noが登録データと一致しない");
                    continue;
                }

                file.resourceId = found.id;
                if (file.resourceType === ResourceType.Text && !!found.textPath) {
                    file.isReplace = true;
                } else if (file.resourceType === ResourceType.Exercise && !!found.exercisePath) {
                    file.isReplace = true;
                } else if (file.resourceType === ResourceType.SampleCode && !!found.sampleCodePath) {
                    file.isReplace = true;
                } else if (file.resourceType === ResourceType.Video && !!found.videoPath) {
                    file.isReplace = true;
                }
            }
        }

        const nextFiles = Array.from(fileMap.values());
        checkNextFiles(nextFiles);
        setFiles(nextFiles);
        updateKey();
    }, [files, data, t, checkNextFiles, updateKey]);

    const deleteFile = useCallback((filename: string) => {
        const nextFiles = files.filter(x => x.name !== filename);
        checkNextFiles(nextFiles);
        setFiles(nextFiles);
    }, [files, checkNextFiles]);

    const [totalCount, setTotalCount] = useState(1);
    const [currentCount, setCurrentCount] = useState(0);
    const progressValue = 100.0 * currentCount / totalCount;
    const progressLabel = `${currentCount}/${totalCount}`;

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn() {
            // filesをCourseResourceごとにグループ化する
            const resourceMap = new Map<string, CourseResourceOperationParam>();
            for(const file of files) {
                const resourceName = file.resourceName ?? "";
                if (!resourceMap.has(resourceName)) {
                    const currentData = data.find(x => x.id === file.resourceId);
                    resourceMap.set(resourceName, {
                        id: file.resourceId,
                        name: file.resourceName ?? "",
                        no: file.resourceNo ?? "",
                        courseId: courseId,
                        currentData,
                    });
                }

                const resource = resourceMap.get(resourceName);
                if (!!resource) {
                    switch (file.resourceType) {
                        case ResourceType.Text:
                            resource.text = file;
                            resource.textState = FileUploadState.Upload;
                            break;
                        case ResourceType.Exercise:
                            resource.exercise = file;
                            resource.exerciseState = FileUploadState.Upload;
                            break;
                        case ResourceType.SampleCode:
                            resource.sampleCode = file;
                            resource.sampleCodeState = FileUploadState.Upload;
                            break;
                        case ResourceType.Video:
                            resource.video = file;
                            resource.videoState = FileUploadState.Upload;
                            break;
                        default:
                            break;
                    }
                }
            }

            const resourceList = Array.from(resourceMap.values());
            setTotalCount(resourceList.length);
            setCurrentCount(0);
            const ret = [];
            for(const resource of resourceList) {
                if (!!resource.currentData) {
                    // 既存データが存在する場合は更新
                    ret.push(await updateCourseResource(resource));
                    setCurrentCount(x => x + 1);
                } else {
                    // 既存データが存在しない場合は新規登録
                    ret.push(await createCourseResource(resource));
                    setCurrentCount(x => x + 1);
                }
            }
            return ret;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("saved", "保存しました。"), { variant: "success" });

            // リソース取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlCourseResourcesByCourseId(courseId) });

            // コンポーネントを初期化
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

    const save = useCallback(() => mutation.mutate(), [mutation]);
    const saveDisabled = files.length === 0 || !!files.find(x => x.isInvalid);

    return (
        <Box p={2}>
            <Box mb={2}>
                <Typography variant="body1">{t("fileNameHelp1", "ファイル名は リソースタイプ_文字列_No_リソース名.拡張子 というパターンに合致するようにします。")}</Typography>
                <Typography variant="body1">{t("fileNameHelp2", "リソースタイプは「テキスト」「問題集」「サンプルコード」「動画」のいずれかとします。")}</Typography>
                <Typography variant="body1">{t("fileNameHelp3", "文字列の部分は「_」を含めないようにします。")}</Typography>
                <Typography variant="body1">{t("fileNameHelp4", "Noは0～9の数値のみで構成された文字列とします。この文字列はリソースのソートに使用されます。")}</Typography>
                <Typography variant="body1">{t("fileNameHelp5", "リソース名は「1章_2節_3項」のように「_」で区切ることで階層化することができます。")}</Typography>
            </Box>
            <Box mb={2}>
                <Button
                    component="label"
                    role={undefined}
                    variant="contained"
                    tabIndex={-1}
                >
                    {t("selectFiles", "ファイル選択")}
                    <VisuallyHiddenInput
                        type="file"
                        multiple
                        accept="application/pdf,video/*"
                        onChange={fileSelected}
                        key={updatedAt} // onChangeでは同じファイルを2度続けて選択すると2回目は処理が実行されないので、onChangeの処理が実行されたらkeyを変更してコンポーネントを初期化する
                    />
                </Button>
            </Box>
            <Box>
                {files.map(file => (
                    <Box key={file.name} display="flex" sx={{ gap: 2, mt: 2, alignItems: "center" }}>
                        <Button variant="contained" onClick={() => deleteFile(file.name)}>{t("delete", "削除")}</Button>
                        <Typography flexGrow={0}>{file.name}</Typography>
                        {file.isReplace && <Alert variant="filled" severity="warning">{t("replace", "更新")}</Alert>}
                        {(file.error ?? file.error2) && <Alert variant="filled" severity="error">{file.error ?? file.error2}</Alert>}
                    </Box>
                ))}
            </Box>
            {mutation.isPending && (
                <MiraCalLinearProgressWithLabel value={progressValue} label={progressLabel} />
            )}
            <Box mt={2}>
                <Button
                    variant="contained"
                    onClick={save}
                    disabled={mutation.isPending || saveDisabled}
                >
                    {t("save", "保存")}
                </Button>
            </Box>
        </Box>
    );
};
export default BatchCreateForm;
