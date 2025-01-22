"use client";

import { parse } from "csv-parse/sync";
import { MiraCalUser } from "@/types/user";

export function getMiraCalUsersFromCsv(csv: string) {
    const users: MiraCalUser[] = [];

    try {
        var rows: { [key: string]: string | undefined }[] = parse(csv, {
            columns: true,
            skip_empty_lines: true,
            relax_column_count:true,
        });

        for(const row of rows) {
            const user: MiraCalUser = {
                id: row["ID"] ?? "",
                name: row["氏名"] ?? "",
                email: row["メールアドレス"] ?? "",
                isAdmin: !!row["管理者"]?.trim(),
                supplementCategory: row["補足分類"] ?? "",
                supplement: row["補足"] ?? "",
            };
            users.push(user);
        }
    } catch (error) {
        console.log(error);
    }

    return users;
}

// yupのemail()と同じチェックになるよう、次のURLのrEmailの値を使用している
// https://github.com/jquense/yup/blob/master/src/string.ts
const emailRegex = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export function isValidEmail(email: string) {
    return emailRegex.test(email);
}
