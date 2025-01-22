import { resources, defaultNS } from "../i18n/Configure_i18next";

declare module "i18next" {
    interface CustomTypeOptions {
        defaultNS: typeof defaultNS;
        resources: typeof resources["ja"];
    }
}
