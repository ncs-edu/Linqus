"use client"

import Link from "next/link";
import { Box, Button, Card, CardActions, CardContent, Typography } from "@mui/material";
import { useAuthState } from "@/hooks/auth";

export default function Home() {
  const authState = useAuthState();
  if (!authState.username) {
    return <></>;
  }
  return (
    <>
      <Typography variant="h5">{`ようこそ、${authState.name}さん！`}</Typography>
      <Box display="flex" flexDirection="row" flexWrap="wrap" gap={2} pt={2}>
        {authState.groups?.admins && (
          <Link href="/users">
            <Card>
              <CardContent>
                <Typography variant="h6">ユーザー</Typography>
                <Typography variant="caption">講座利用ユーザーの管理を行う</Typography>
              </CardContent>
              <CardActions>
                <Button size="small">設定を行う（管理者専用）</Button>
              </CardActions>
            </Card>
          </Link>
        )}
        <Link href="/courses">
          <Card>
            <CardContent>
              <Typography variant="h6">講座</Typography>
              <Typography variant="caption">講座選択を行う</Typography>
            </CardContent>
            <CardActions>
              <Button size="small">講座を選択する</Button>
            </CardActions>
          </Card>
        </Link>
        {authState.groups?.admins && (
          <Link href="/editCourses">
            <Card>
              <CardContent>
                <Typography variant="h6">講座編集</Typography>
                <Typography variant="caption">講座の編集を行う</Typography>
              </CardContent>
              <CardActions>
                <Button size="small">設定を行う（管理者専用）</Button>
              </CardActions>
            </Card>
          </Link>
        )}
        {authState.groups?.admins && (
          <Link href="/settings">
            <Card>
              <CardContent>
                <Typography variant="h6">設定</Typography>
                <Typography variant="caption">システムの設定を行う</Typography>
              </CardContent>
              <CardActions>
                <Button size="small">設定を行う（管理者専用）</Button>
              </CardActions>
            </Card>
          </Link>
        )}
      </Box>
    </>
  );
}
