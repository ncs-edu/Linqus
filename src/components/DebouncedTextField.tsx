import { TextField, TextFieldProps } from "@mui/material";
import { FC, useEffect, useState } from "react";

type DebouncedTextFieldProps = {
    value: string,
    debounce?: number,
    onChange: (value: string) => void,
} & Omit<TextFieldProps, "onChange">;

export const DebouncedTextField: FC<DebouncedTextFieldProps> = ({
    value: initialValue,
    onChange,
    debounce = 500,
    ...props
}) => {
    const [value, SetValue] = useState(initialValue);

    useEffect(() => {
        const timeout = setTimeout(() => {
            onChange(value);
        }, debounce);
        return () => clearTimeout(timeout);
    }, [debounce, onChange, value]);

    return (
        <TextField
            value={value}
            onChange={e => SetValue(e.target.value)}
            {...props}
        />
    );
};
export default DebouncedTextField;
