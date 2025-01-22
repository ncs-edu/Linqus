import { Autocomplete, TextField, TextFieldProps } from "@mui/material";
import { useField } from "formik";

type SelectOption<T = string> = {
    label: string,
    value: T,
};

type MiraCalAutoCompleteComboBoxProps<O> = TextFieldProps & {
    name: string,
    label: React.ReactNode,
    options: O[],
};

export function MiraCalAutoCompleteComboBox<O extends SelectOption>({
    name, label, options, ...props
}: MiraCalAutoCompleteComboBoxProps<O>) {
    const [field, meta, helper] = useField(name);

    return (
        <Autocomplete
            value={field.value}
            options={options}
            renderInput={(params) => (
                <TextField
                    {...params}
                    InputLabelProps={{
                        shrink: true,
                        ...props.InputLabelProps,
                    }}
                    InputProps={{
                        ...params.InputProps,
                    }}
                    label={label}
                    error={!!(meta.touched && meta.error)}
                    helperText={meta.touched && meta.error}
                />
            )}
            getOptionLabel={option => (option as O).label ?? ""}
            onBlur={() => helper.setTouched(true)}
            isOptionEqualToValue={(a, b) => {
                return a.value === b.value;
            }}
            onInputChange={(_event, value, reason) => {
                // ×クリックするとonChangeでvalueにnullが入ってくるので、これは不要ぽい
                // if (reason === "clear") {
                //     helper.setValue(null);
                //     return;
                // }
                
                if (reason === "input") {
                    // 入力テキストがlabelと一致したらその項目を選択する
                    const found = options.find(x => x.label === value);
                    if (found) {
                        helper.setValue(found);
                    }
                }
            }}
            onChange={(_event, value) => {
                if (typeof value === "string") {
                    return;
                }
                
                helper.setValue(value);
            }}
        />
    );
};
export default MiraCalAutoCompleteComboBox;
