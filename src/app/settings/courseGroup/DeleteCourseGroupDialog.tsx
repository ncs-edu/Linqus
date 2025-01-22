"use client";

import { FC, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";
import { Formik } from "formik";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { GraphQLResult } from "aws-amplify/api";
import { graphqlOperation } from "@aws-amplify/api-graphql";
import { deleteCourseGroup } from "@/graphql/mutations";
import { CourseGroup, DeleteCourseGroupInput, DeleteCourseGroupMutation, DeleteCourseGroupMutationVariables } from "@/API";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalTextField from "@/components/MiraCalTextField";
import MiraCalButton from "@/components/MiraCalButton";
import { client } from "@/components/APIClientProvider";
import { useEnqueueSnackbar } from "@/hooks/ui";
import { queryKeys } from "@/services/queryKeys";

// 複数レコードを1リクエストで削除する
async function graphqlDeleteCourseGroups(data: CourseGroup[]) {
    if (data.length === 0) {
        return;
    }

    const query = `mutation DeleteCourseGroups(
    ${data.map((x, i) => `$input${i}: DeleteCourseGroupInput!`).join("\n,")}
) {
    ${data.map((x, i) => `delete${i}: deleteCourseGroup(input: $input${i}) { id }`).join("\n")}
}`;

    const variables = data.reduce((acc, obj, index) => {
        const key = `input${index}`;
        acc[key] = { id: obj.id };
        return acc;
    }, {} as { [key: string]: DeleteCourseGroupInput });

    const result = await client.graphql({
        query,
        variables,
    }) as GraphQLResult<{[key: string]: { id: string }}>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    const ret = Object.values(result.data);
    if (ret.some(x => !x.id)) { throw new Error("Failed to delete some CourseGroup"); }
    return ret;
}

// 1レコード削除
async function graphqlDeleteCourseGroup(input: DeleteCourseGroupInput) {
    const result = await client.graphql(
        graphqlOperation(
            deleteCourseGroup,
            {
                input,
            } as DeleteCourseGroupMutationVariables
        )
    ) as GraphQLResult<DeleteCourseGroupMutation>;
    if (result.errors) { throw new Error(JSON.stringify(result.errors)); }
    if (!result.data.deleteCourseGroup) { throw new Error("Failed to delete CourseGroup"); }
    return result.data.deleteCourseGroup;
}

type FormValues = {
    key: string,
};

type DeleteCourseGroupDialogProps = {
    isOpened: boolean,
    close: () => void,
    data: CourseGroup[] | null,

    onDelete: () => void,
};

export const DeleteCourseGroupDialog: FC<DeleteCourseGroupDialogProps> = ({
    isOpened,
    close,
    data,
    onDelete,
}) => {
    const { t } = useTranslation("translation", { keyPrefix: "settings/courseGroup/DeleteCourseGroupDialog" });

    const validationSchema = useMemo(() => yup.object().shape({
        key: yup.string().required().default("").oneOf<string>(["delete"], t("inputDelete", "「delete」を入力してください。")),
    }), [t]);

    const initialValues: FormValues = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            // 複数レコードを1リクエストで削除
            // レコードが5個とか25個とかくらいだとPromise.allで1個ずつ削除するほうが速い
            // if (true) {
            //     const begin = performance.now();
            //     const ret = await graphqlDeleteCourseGroups(data ?? []);
            //     const end = performance.now();
            //     console.log(`elapsed: ${end - begin}`);
            //     return ret;
            // }

            //const begin = performance.now();
            const deletedCourseGroups = await Promise.all((data ?? []).map(courseGroup => graphqlDeleteCourseGroup({ id: courseGroup.id, })));
            //const end = performance.now();
            //console.log(`elapsed: ${end - begin}`);
            return deletedCourseGroups;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("courseGroupDeleted", "講座分類を削除しました。"), { variant: "success" });

            // 一覧取得クエリを無効化して再取得されるようにする
            queryClient.invalidateQueries({ queryKey: queryKeys.graphqlListAllCourseGroups });

            onDelete();

            // ダイアログを閉じる
            close();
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
        <Dialog fullWidth maxWidth="sm" open={isOpened} onClose={close}>
            <DialogTitle>{t("deleteCourseGroup", "講座分類削除")}</DialogTitle>
            <Formik<FormValues>
                validationSchema={validationSchema}
                initialValues={initialValues}
                onSubmit={onSubmit}
            >
                <MiraCalForm disablePadding disableGap>
                    <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                        <DialogContentText>
                            {t("pushDeleteButton", "選択中の{{count}}件のデータを削除するには「delete」を入力してから削除ボタンを押してください。", { count: data?.length })}
                        </DialogContentText>
                        <MiraCalTextField
                            name="key"
                            type="text"
                        />
                    </DialogContent>
                    <DialogActions sx={{ p: 3, pt: 0 }}>
                        <MiraCalButton
                            variant="contained"
                            type="submit"
                            disabled={mutation.isPending}
                        >
                            {t("delete", "削除")}
                        </MiraCalButton>
                        <MiraCalButton
                            variant="contained"
                            onClick={close}
                        >
                            {t("cancel", "キャンセル")}
                        </MiraCalButton>
                    </DialogActions>
                </MiraCalForm>
            </Formik>
        </Dialog>
    );
};
export default DeleteCourseGroupDialog;
