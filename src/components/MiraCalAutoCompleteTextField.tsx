import { Autocomplete, TextField } from "@mui/material";
import { useField } from "formik";
import { FC, ReactNode } from "react";

type SelectOption<TValue> = {
    label?: string,
    value: TValue,
};

type MiraCalAutoCompleteTextFieldProps = {
    name: string,
    label: ReactNode,
    options: SelectOption<string>[],
};

export const MiraCalAutoCompleteTextField: FC<MiraCalAutoCompleteTextFieldProps> = ({ name, label, options }) => {
    const [field, meta, helper] = useField(name);

    return (
        <Autocomplete
            value={field.value ?? ""}
            freeSolo
            options={options}
            renderInput={(props) => {
                return (
                    <TextField
                        {...props}
                        InputLabelProps={{
                            shrink: true,
                            ...props.InputLabelProps,
                        }}
                        InputProps={{
                            ...props.InputProps,
                            ...field,
                        }}
                        label={label}
                        onBlur={field.onBlur}
                        onChange={field.onChange}
                        error={!!(meta.touched && meta.error)}
                        helperText={meta.touched && meta.error}
                    />
                )
            }}
            onInputChange={(_event, _value, reason) => {
                if (reason === "clear") {
                    helper.setValue("");
                }
            }}
            onChange={(_event, value) => {
                if (typeof value === "string") {
                    helper.setValue(value);
                    return;
                }
                helper.setValue(value?.value);
            }}
        />
    );
};
export default MiraCalAutoCompleteTextField;
