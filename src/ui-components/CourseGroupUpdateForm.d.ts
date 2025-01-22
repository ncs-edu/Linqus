/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

import * as React from "react";
import { GridProps, TextFieldProps } from "@aws-amplify/ui-react";
import { CourseGroup } from "../API.ts";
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
export declare type CourseGroupUpdateFormInputValues = {
    name?: string;
};
export declare type CourseGroupUpdateFormValidationValues = {
    name?: ValidationFunction<string>;
};
export declare type PrimitiveOverrideProps<T> = Partial<T> & React.DOMAttributes<HTMLDivElement>;
export declare type CourseGroupUpdateFormOverridesProps = {
    CourseGroupUpdateFormGrid?: PrimitiveOverrideProps<GridProps>;
    name?: PrimitiveOverrideProps<TextFieldProps>;
} & EscapeHatchProps;
export declare type CourseGroupUpdateFormProps = React.PropsWithChildren<{
    overrides?: CourseGroupUpdateFormOverridesProps | undefined | null;
} & {
    id?: string;
    courseGroup?: CourseGroup;
    onSubmit?: (fields: CourseGroupUpdateFormInputValues) => CourseGroupUpdateFormInputValues;
    onSuccess?: (fields: CourseGroupUpdateFormInputValues) => void;
    onError?: (fields: CourseGroupUpdateFormInputValues, errorMessage: string) => void;
    onChange?: (fields: CourseGroupUpdateFormInputValues) => CourseGroupUpdateFormInputValues;
    onValidate?: CourseGroupUpdateFormValidationValues;
} & React.CSSProperties>;
export default function CourseGroupUpdateForm(props: CourseGroupUpdateFormProps): React.ReactElement;
