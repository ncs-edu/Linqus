"use client";

import { generateClient } from "aws-amplify/api";
import { FC, PropsWithChildren, createContext, useContext } from "react";

export const client = generateClient();

// 直接インポートすれば良いのでcontext使う必要ないのでは？
// const APIClientContext = createContext(client);
// export const APIClientProvider: FC<PropsWithChildren> = ({ children }) => {
//     return (
//         <APIClientContext.Provider value={client}>
//             {children}
//         </APIClientContext.Provider>
//     ); 
// };
// export const useAPIClient = () => useContext(APIClientContext);

export const APIClientProvider: FC<PropsWithChildren> = ({ children }) => {
    return (
        <>
            {children}
        </>
    );
};

export default APIClientProvider;
