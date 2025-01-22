"use client";

import { getUrl } from "aws-amplify/storage";
import { useQuery } from "@tanstack/react-query";
import { graphqlGetResourceURL } from "@/services/graphql";

/**
 * storageにあるファイルのダウンロード用URLを取得する（管理者用）。
 * 管理者以外でもダウンロードURLは取得できるが、一般ユーザーの場合はファイルはダウンロードできない。
 * @param filePath ファイルのパス
 * @param expiresIn URLの有効期限[秒]
 * @returns ダウンロード用URL
 */
export function useStorageFileForAdmins(filePath: string | null | undefined, expiresIn: number = 900) {
    return useQuery({
        queryKey: ["storage", filePath],
        async queryFn() {
            if (!filePath) {
                return null;
            }
            const getUrlResult = await getUrl({
                path: filePath,
                options: {
                    validateObjectExistence: false,
                    expiresIn: expiresIn,
                    useAccelerateEndpoint: false,
                },
            });
            return getUrlResult.url.toString();
        },
        staleTime: expiresIn * 1000,    // ミリ秒なので1000倍する
    });
}

/**
 * storageにあるファイルのダウンロード用URLを取得する（ユーザー用）。
 * graphqlのCourseUserInfoに受講者として登録されたユーザーで、受講期間内の場合のみダウンロードURLが返される。
 * @param filePath ファイルのパス
 * @param expiresIn URLの有効期限[秒]
 * @returns ダウンロード用URL
 */
export function useStorageFileForUsers(filePath: string | null | undefined, expiresIn: number = 900) {
    return useQuery({
        queryKey: ["storageForUsers", filePath],
        async queryFn() {
            if (!filePath) {
                return null;
            }
            const result = await graphqlGetResourceURL(filePath);
            return result;
        },
        staleTime: expiresIn * 1000,    // ミリ秒なので1000倍する
    })
}
