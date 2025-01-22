"use client";

import { remove, uploadData } from "aws-amplify/storage";
import { fileTypeFromBlob } from "file-type";
import { v4 as uuidv4 } from "uuid";
import { CourseResource } from "@/API";
import { FileUploadState } from "@/components/MiraCalFileUpload";
import { graphqlCreateCourseResource, graphqlUpdateCourseResource } from "./graphql";

export type CourseResourceOperationParam = {
    id?: string,
    name: string,
    no: string,
    courseId?: string,
    text?: File,
    exercise?: File,
    sampleCode?: File,
    video?: File,
    textState?: string,
    exerciseState?: string,
    sampleCodeState?: string,
    videoState?: string,
    currentData?: CourseResource,
};

export async function createCourseResource(param: CourseResourceOperationParam) {
    if (!param.courseId) {
        throw new Error("invalid param.courseId");
    }

    const id = uuidv4();

    let textPath: string | undefined = "";
    let exercisePath: string | undefined = "";
    let sampleCodePath: string | undefined = "";
    let videoPath: string | undefined = "";

    async function processFile(category: string, file?: File, state?: string) {
        let retPath: string | undefined = undefined;

        if (state === FileUploadState.Upload && !!file) {
            retPath = `public/${param.courseId}/${id}/${category}/${file.name}`;
            const fileTypeResult = await fileTypeFromBlob(file);
            const result = await uploadData({
                path: retPath,
                data: file,
                options: {
                    contentType: fileTypeResult ? fileTypeResult.mime : undefined,
                },
            }).result;
        }

        return retPath;
    }

    try {
        // 並列にアップロードするとなぜか処理が戻ってこない場合があるので、1つずつ処理する
        textPath = await processFile("text", param.text, param.textState);
        exercisePath = await processFile("exercise", param.exercise, param.exerciseState);
        sampleCodePath = await processFile("sampleCode", param.sampleCode, param.sampleCodeState);
        videoPath = await processFile("video", param.video, param.videoState);

        // DB更新
        const createdCourseResource = await graphqlCreateCourseResource({
            id: id,
            courseId: param.courseId,
            name: param.name,
            no: param.no,
            textPath: textPath,
            exercisePath: exercisePath,
            sampleCodePath: sampleCodePath,
            videoPath: videoPath,
        });
        console.log(createdCourseResource);
        return createdCourseResource;
    } catch(e) {
        // アップロードしたファイルを削除する
        if (!!textPath) {
            await remove({ path: textPath });
        }
        if (!!exercisePath) {
            await remove({ path: exercisePath });
        }
        if (!!sampleCodePath) {
            await remove({ path: sampleCodePath });
        }
        if (!!videoPath) {
            await remove({ path: videoPath });
        }

        // 例外を再スロー
        if (e instanceof Error) {
            throw new Error(e.message, { cause: e });
        }
        throw e;
    }
}

export async function updateCourseResource(param: CourseResourceOperationParam) {
    if (!param.currentData) {
        throw new Error("invalid currentData");
    }

    const id = param.currentData.id;

    async function processFile(category: string, file?: File, currentFilePath?: string | null, state?: string) {
        let retPath: string | undefined = undefined;

        // 変更なし以外の場合は現在のファイルを削除する
        if (state === FileUploadState.Upload || state === FileUploadState.Delete) {
            if (!!currentFilePath) {
                const result = await remove({
                    path: currentFilePath,
                });
                retPath = "";
            }
        }

        // ファイルが選択されている場合、アップロード
        if (state === FileUploadState.Upload && !!file) {
            retPath = `public/${param.courseId}/${id}/${category}/${file.name}`;
            const fileTypeResult = await fileTypeFromBlob(file);
            const result = await uploadData({
                path: retPath,
                data: file,
                options: {
                    contentType: fileTypeResult ? fileTypeResult.mime : undefined,
                },
            }).result;
        }

        return retPath;
    };

    // 新規作成で並列アップロードをすると上手くいかない場合があったので、ここでも1つずつ順番に処理する
    const textPath = await processFile("text", param.text, param.currentData.textPath, param.textState);
    const exercisePath = await processFile("exercise", param.exercise, param.currentData.exercisePath, param.exerciseState);
    const sampleCodePath = await processFile("sampleCode", param.sampleCode, param.currentData.sampleCodePath, param.sampleCodeState);
    const videoPath = await processFile("video", param.video, param.currentData.videoPath, param.videoState);

    // DB更新
    const updatedCourseResource = await graphqlUpdateCourseResource({
        id: id,
        name: param.name,
        no: param.no,
        textPath: textPath,
        exercisePath: exercisePath,
        sampleCodePath: sampleCodePath,
        videoPath: videoPath,
    });
    console.log(updatedCourseResource);
    return updatedCourseResource;
}
