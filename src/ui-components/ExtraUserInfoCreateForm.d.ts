/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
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
export declare type ExtraUserInfoCreateFormInputValues = {
    supplementCategory?: string;
    supplement?: string;
};
export declare type ExtraUserInfoCreateFormValidationValues = {
    supplementCategory?: ValidationFunction<string>;
    supplement?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type ExtraUserInfoCreateFormOverridesProps = {
    ExtraUserInfoCreateFormGrid?: PrimitiveOverrideProps<GridProps>;
    supplementCategory?: PrimitiveOverrideProps<TextFieldProps>;
    supplement?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type ExtraUserInfoCreateFormProps = React.PropsWithChildren<{
    overrides?: ExtraUserInfoCreateFormOverridesProps | undefined | null;
} & {
    clearOnSuccess?: boolean;
    onSubmit?: (fields: ExtraUserInfoCreateFormInputValues) => ExtraUserInfoCreateFormInputValues;
    onSuccess?: (fields: ExtraUserInfoCreateFormInputValues) => void;
    onError?: (fields: ExtraUserInfoCreateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: ExtraUserInfoCreateFormInputValues) => ExtraUserInfoCreateFormInputValues;
    onValidate?: ExtraUserInfoCreateFormValidationValues;
} & React.CSSProperties>;
export default function ExtraUserInfoCreateForm(props: ExtraUserInfoCreateFormProps): React.ReactElement;
