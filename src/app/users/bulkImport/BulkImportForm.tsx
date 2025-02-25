"use client";

import { FC, useCallback, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Alert, Stack } from "@mui/material";
import { Formik } from "formik";
import * as yup from 'yup'
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEnqueueSnackbar } from "@/hooks/ui";
import MiraCalForm from "@/components/MiraCalForm";
import MiraCalFormAction from "@/components/MiraCalFormAction";
import MiraCalButton from "@/components/MiraCalButton";
import MiraCalCsvField from "@/components/MiraCalCsvField";
import MiraCalLinearProgressWithLabel from "@/components/MiraCalLinearProgressWithLabel";
import { useGetSystemSetting } from "@/services/graphql";
import { initialPassword } from "@/services/SystemSettingsKey";
import { MiraCalUser } from "@/types/user";
import PreviewTable from "./PreviewTable";
import { useMiraCalUsersContext } from "../hook";
import { createMiraCalUser, invalidateMiraCalUserQuery } from "../user";
import { getMiraCalUsersFromCsv, isValidEmail } from "./util";

type FormValues = {
    csv: string,
};

type BulkImportFormProps = {
    update: () => void,
};

export const BulkImportForm: FC<BulkImportFormProps> = ({ update }) => {
    const { t } = useTranslation("translation", { keyPrefix: "users/bulkImport/BulkImportForm" });
    const qinitialPassword = useGetSystemSetting(initialPassword);

    const [inputErrors, setInputErrors] = useState<string[]>([]);

    const query = useMiraCalUsersContext();
    const currentUsers = query.data ?? [];
    const currentUserIds = new Set(currentUsers.map(x => x.id));

    const validationSchema = useMemo(() => yup.object().shape({
        csv: yup.string().required().default(""),
    }), []);

    const initialValues: FormValues = useMemo(() => validationSchema.cast({
    }), [validationSchema]);

    const [totalCount, setTotalCount] = useState(1);
    const [currentCount, setCurrentCount] = useState(0);
    const progressValue = 100.0 * currentCount / totalCount;
    const progressLabel = `${currentCount}/${totalCount}`;

    const enqueueSnackbar = useEnqueueSnackbar();
    const queryClient = useQueryClient();
    const mutation = useMutation({
        async mutationFn(values: FormValues) {
            const users = getMiraCalUsersFromCsv(values.csv);

            const initialPassword = qinitialPassword.data?.value;
            if (!initialPassword) {
                throw new Error(t("notSetInitialPassword", "初期パスワードが設定されていません。"));
            }

            // 入力チェック
            const errors: string[] = [];
            if (users.length === 0) {
                errors.push(t("errorNoValidData", "有効なデータが入力されていません。"));
            }
            users.forEach((user, i) => {
                const index = i + 1;
                // idチェック
                if (!user.id) {
                    errors.push(t("errorIdRequired", "{{index}}件目: IDが入力されていません。", { index }));
                }
                if (currentUserIds.has(user.id.toLowerCase())) {
                    errors.push(t("errorIdAlreadyExists", "{{index}}件目: 入力されたIDは既に使用されています。", { index }));
                }

                // 氏名チェック
                if (!user.name) {
                    errors.push(t("errorNameRequired", "{{index}}件目: 氏名が入力されていません。", { index }));
                }

                // メールアドレスチェック
                if (!user.email) {
                    errors.push(t("errorEmailRequired", "{{index}}件目: メールアドレスが入力されていません。", { index }));
                } else {
                    if (!isValidEmail(user.email)) {
                        errors.push(t("errorEmailInvalid", "{{index}}件目: メールアドレスが正しくありません。", { index }));
                    }
                }
            });
            setInputErrors(errors);
            if (errors.length > 0) {
                throw new Error(t("inputError", "入力データにエラーがあります。"));
            }

            // ユーザー作成
            // Promise.allで並列処理すると大量データの場合にネットワークエラーが発生するので、1件ずつ処理する
            //const createdUsers = await Promise.all(users.map(user => createMiraCalUser(user)));
            setTotalCount(users.length);
            setCurrentCount(0);
            const createdUsers: MiraCalUser[] = [];
            for(const user of users) {
                createdUsers.push(await createMiraCalUser(user, initialPassword));
                setCurrentCount(x => x + 1);
            }
            return createdUsers;
        },
        onSuccess(data, variables, context) {
            enqueueSnackbar(t("imported", "取り込みました。"), { variant: "success" });

            // 入力欄を初期化するため、このコンポーネントを再表示する
            update();

            // ユーザー一覧取得クエリを無効化して再取得されるようにする
            invalidateMiraCalUserQuery(queryClient);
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
        <Formik<FormValues>
            validationSchema={validationSchema}
            initialValues={initialValues}
            onSubmit={onSubmit}
        >
            <MiraCalForm>
                <MiraCalCsvField
                    name="csv"
                    label={t("csv", "CSV")}
                    sampleUrl="/csv/createUsers.csv"
                />
                {inputErrors.length > 0 && (
                    <Stack direction="column" gap={1}>
                        {inputErrors.map(error => (
                            <Alert key={error} severity="error">{error}</Alert>
                        ))}
                    </Stack>
                )}
                <PreviewTable
                    name="csv"
                />
                {mutation.isPending && (
                    <MiraCalLinearProgressWithLabel value={progressValue} label={progressLabel} />
                )}
                <MiraCalFormAction>
                    <MiraCalButton
                        variant="contained"
                        type="submit"
                        disabled={mutation.isPending || !qinitialPassword.isFetched}
                    >
                        {t("import", "取込")}
                    </MiraCalButton>
                </MiraCalFormAction>
            </MiraCalForm>
        </Formik>
    );
};
export default BulkImportForm;
