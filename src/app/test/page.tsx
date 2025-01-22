"use client";

import { List, ListItem } from "@mui/material";
import Link from "next/link";

export default function Page() {
    return (
        <>
            <List>
                <ListItem><Link href="/test/1">テスト1 object要素でpdfを表示</Link></ListItem>
                <ListItem><Link href="/test/2">テスト2 object要素でpdfを表示</Link></ListItem>
                <ListItem><Link href="/test/3">テスト3 iframe要素でPDFを表示</Link></ListItem>
                <ListItem><Link href="/test/4">テスト4 iframe要素でPDF.jsのviewerでPDFを表示</Link></ListItem>
                <ListItem><Link href="/test/5">テスト5 iframe要素でPDF.js(legacy)のviewerでPDFを表示</Link></ListItem>
                <ListItem><Link href="/test/6">テスト6 PDF.jsのviewer.htmlを修正して印刷・ダウンロードボタンなどを非表示にした</Link></ListItem>
                <ListItem><Link href="/test/7">テスト7 storageからのファイルダウンロード（権限チェック付き）</Link></ListItem>
            </List>
        </>
    );
};
