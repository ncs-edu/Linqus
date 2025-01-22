"use client";

import { List, ListItem, ListItemText } from "@mui/material";
import { useListAllExtraUserInfos } from "@/services/graphql";

export default function Page() {
    const query = useListAllExtraUserInfos();
    return (
        <>
            <p>さんぷる</p>
            {query.isLoading && (
                <p>loading...</p>
            )}
            {query.isFetched && (
                <List dense>
                    {(query.data ?? []).map(x => (
                        <ListItem key={x.id}>
                            <ListItemText>{x.id}</ListItemText>
                        </ListItem>
                    ))}
                </List>
            )}
        </>
    );
}
