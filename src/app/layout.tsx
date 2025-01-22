import "@/components/ConfigureAmplifyClientSide";
import "@/components/ConfigureYup";
import "@/i18n/Configure_i18next";
import type { Metadata } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import MiraCalThemeProvider from "@/components/MiraCalThemeProvider";
import AuthenticatorProvider from "@/components/AuthenticatorProvider";
import AuthProvider from "@/components/AuthProvider";
import APIClientProvider from "@/components/APIClientProvider";
import MiraCalQueryClientProvider from "@/components/MiraCalQueryClientProvider";
import MiraCalSnackbarProvider from "@/components/MiraCalSnackbarProvider";
import MiraCalMainUI3 from "@/components/MiraCalMainUI3";
import MiraCalFavicon from "@/components/MiraCalFavicon";

export const metadata: Metadata = {
  // react-i18nextはサーバーコンポーネントに非対応ぽい？
  //title: i18n.t("site.name", "MiraCal"),
  //description: i18n.t("site.description", "Next.js勉強用サイト"),
  title: "MiraCal",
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
        <MiraCalFavicon />
      </head>
      <body>
        <AppRouterCacheProvider>
          <MiraCalThemeProvider>
            <MiraCalSnackbarProvider>
              <AuthenticatorProvider>
                <AuthProvider>
                  <APIClientProvider>
                    <MiraCalQueryClientProvider>
                      <MiraCalMainUI3>
                        {children}
                      </MiraCalMainUI3>
                    </MiraCalQueryClientProvider>
                  </APIClientProvider>
                </AuthProvider>
              </AuthenticatorProvider>
            </MiraCalSnackbarProvider>
          </MiraCalThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
