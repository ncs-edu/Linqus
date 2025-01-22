"use client";

import { remove } from "aws-amplify/storage";
import { CourseResource } from "@/API";
import { graphqlDeleteCourseResource } from "./graphql";

export async function deleteCourseResource(x: CourseResource) {
    // ストレージのファイルを削除
    async function deleteFile(filePath: string | null | undefined) {
        if (!!filePath) {
            return await remove({
                path: filePath,
            });
        }
    }

    // アップロードでは並列処理すると上手くいかない場合があったので、削除も1つずつ処理する
    await deleteFile(x.textPath);
    await deleteFile(x.exercisePath);
    await deleteFile(x.sampleCodePath);
    await deleteFile(x.videoPath);

    const ret = await graphqlDeleteCourseResource({ id: x.id });
    console.log(ret);
    return ret;
}
