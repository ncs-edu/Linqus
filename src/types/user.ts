
// cognitoから取得するユーザー情報
export type AdminQueriesUser = {
    // cognitoのusername
    id: string,
    email: string,
    name: string,
};

export type MiraCalUser = AdminQueriesUser & {
    // cognitoでユーザーがadminsグループに所属しているかどうか
    isAdmin: boolean,

    // graphqlのExtraUserInfoから取得したデータ
    supplementCategory?: string,
    supplement?: string,
};

export type AdminQueriesGroup = "admins" | "users";
