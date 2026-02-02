"use client";

import { createContext, Dispatch, SetStateAction, useContext, useMemo } from "react";
import { LinqusUser } from "@/types/user";
import { useListAllUsers, useListAllUsersInGroup } from "@/services/AdminQueries";
import { useListAllExtraUserInfos } from "@/services/graphql";

type UseLinqusUsersResult = {
    data: LinqusUser[],
    isLoading: boolean,
    isFetched: boolean,
    isFetching: boolean,
    refetch: () => void,
};

export function useLinqusUsers() {
    const qUsers = useListAllUsers();
    const qAdmins = useListAllUsersInGroup("admins");
    const qExtras = useListAllExtraUserInfos();
    const ret = useMemo(() => {
        const isLoading = qUsers.isLoading || qAdmins.isLoading || qExtras.isLoading;
        const isFetched = qUsers.isFetched && qAdmins.isFetched && qExtras.isFetched;
        const isFetching = qUsers.isFetching || qAdmins.isFetching || qExtras.isFetching;

        let data: LinqusUser[] = [];
        if (isFetched) {
            const m = new Map<string, LinqusUser>((qUsers.data ?? []).map(x => [x.id, { ...x, isAdmin: false }]));

            for (const admin of (qAdmins.data ?? [])) {
                const user = m.get(admin.id);
                if (!!user) {
                    user.isAdmin = true;
                }
            }

            for (const extra of (qExtras.data ?? [])) {
                // cognitoのusernameは小文字に変換されて登録されるため、キーを小文字にしてMapから取得
                const user = m.get(extra.id.toLowerCase());
                if (!!user) {
                    user.supplementCategory = extra.supplementCategory ?? undefined;
                    user.supplement = extra.supplement ?? undefined;
                }
            }

            data = Array.from(m.values());
        }

        return {
            data,
            isLoading,
            isFetched,
            isFetching,
            refetch: () => {
                qUsers.refetch();
                qAdmins.refetch();
                qExtras.refetch();
            }
        };
    }, [qUsers, qAdmins, qExtras]);
    return ret;
}

const defaultValue: UseLinqusUsersResult = {
    data: [],
    isLoading: true,
    isFetched: false,
    isFetching: true,
    refetch: () => {},
};
export const LinqusUsersContext = createContext(defaultValue);
export const useLinqusUsersContext = () => useContext(LinqusUsersContext);

export type ExpandMap = {
    [key: string]: boolean,
};

type CommonData = {
    expandMap: ExpandMap,
    setExpandMap: Dispatch<SetStateAction<ExpandMap>>,
};
const defaultValueCommonData = {} as CommonData;

export const CommonDataContext = createContext(defaultValueCommonData);
export const useCommonData = () => useContext(CommonDataContext);
