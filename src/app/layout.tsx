import "@/components/ConfigureAmplifyClientSide";
import "@/components/ConfigureYup";
import "@/i18n/Configure_i18next";
import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import LinqusThemeProvider from "@/components/LinqusThemeProvider";
import AuthenticatorProvider from "@/components/AuthenticatorProvider";
import AuthProvider from "@/components/AuthProvider";
import APIClientProvider from "@/components/APIClientProvider";
import LinqusQueryClientProvider from "@/components/LinqusQueryClientProvider";
import LinqusSnackbarProvider from "@/components/LinqusSnackbarProvider";
import LinqusMainUI3 from "@/components/LinqusMainUI3";
import LinqusFavicon from "@/components/LinqusFavicon";

export const metadata: Metadata = {
  // react-i18nextはサーバーコンポーネントに非対応ぽい？
  //title: i18n.t("site.name", "Linqus"),
  //description: i18n.t("site.description", "Next.js勉強用サイト"),
  title: "Linqus",
  description: "Next.js勉強用サイト",
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode,
}) {
  return (
    <html lang="ja">
      <head>
        <LinqusFavicon />
      </head>
      <body>
        <AppRouterCacheProvider>
          <LinqusThemeProvider>
            <LinqusSnackbarProvider>
              <AuthenticatorProvider>
                <AuthProvider>
                  <APIClientProvider>
                    <LinqusQueryClientProvider>
                      <LinqusMainUI3>
                        {children}
                      </LinqusMainUI3>
                    </LinqusQueryClientProvider>
                  </APIClientProvider>
                </AuthProvider>
              </AuthenticatorProvider>
            </LinqusSnackbarProvider>
          </LinqusThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
