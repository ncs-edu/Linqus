/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { ExtraUserInfo } from "../API.ts";
export declare type EscapeHatchProps = {
    [elementHierarchy: string]: Record<string, unknown>;
} | null;
export declare type VariantValues = {
    [key: string]: string;
};
export declare type Variant = {
    variantValues: VariantValues;
    overrides: EscapeHatchProps;
};
export declare type ValidationResponse = {
    hasError: boolean;
    errorMessage?: string;
};
export declare type ValidationFunction<T> = (value: T, validationResponse: ValidationResponse) => ValidationResponse | Promise<ValidationResponse>;
export declare type ExtraUserInfoUpdateFormInputValues = {
    supplementCategory?: string;
    supplement?: string;
};
export declare type ExtraUserInfoUpdateFormValidationValues = {
    supplementCategory?: ValidationFunction<string>;
    supplement?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type ExtraUserInfoUpdateFormOverridesProps = {
    ExtraUserInfoUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    supplementCategory?: PrimitiveOverrideProps<TextFieldProps>;
    supplement?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type ExtraUserInfoUpdateFormProps = React.PropsWithChildren<{
    overrides?: ExtraUserInfoUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    extraUserInfo?: ExtraUserInfo;
    onSubmit?: (fields: ExtraUserInfoUpdateFormInputValues) => ExtraUserInfoUpdateFormInputValues;
    onSuccess?: (fields: ExtraUserInfoUpdateFormInputValues) => void;
    onError?: (fields: ExtraUserInfoUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: ExtraUserInfoUpdateFormInputValues) => ExtraUserInfoUpdateFormInputValues;
    onValidate?: ExtraUserInfoUpdateFormValidationValues;
} & React.CSSProperties>;
export default function ExtraUserInfoUpdateForm(props: ExtraUserInfoUpdateFormProps): React.ReactElement;
