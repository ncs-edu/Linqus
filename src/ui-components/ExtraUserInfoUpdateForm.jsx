/***************************************************************************
 * The contents of this file were generated with Amplify Studio.           *
 * Please refrain from making any modifications to this file.              *
 * Any changes to this file will be overwritten when running amplify pull. *
 **************************************************************************/

/* eslint-disable */
import * as React from "react";
import { Button, Flex, Grid, TextField } from "@aws-amplify/ui-react";
import { fetchByPath, getOverrideProps, validateField } from "./utils";
import { generateClient } from "aws-amplify/api";
import { getExtraUserInfo } from "../graphql/queries";
import { updateExtraUserInfo } from "../graphql/mutations";
const client = generateClient();
export default function ExtraUserInfoUpdateForm(props) {
  const {
    id: idProp,
    extraUserInfo: extraUserInfoModelProp,
    onSuccess,
    onError,
    onSubmit,
    onValidate,
    onChange,
    overrides,
    ...rest
  } = props;
  const initialValues = {
    supplementCategory: "",
    supplement: "",
  };
  const [supplementCategory, setSupplementCategory] = React.useState(
    initialValues.supplementCategory
  );
  const [supplement, setSupplement] = React.useState(initialValues.supplement);
  const [errors, setErrors] = React.useState({});
  const resetStateValues = () => {
    const cleanValues = extraUserInfoRecord
      ? { ...initialValues, ...extraUserInfoRecord }
      : initialValues;
    setSupplementCategory(cleanValues.supplementCategory);
    setSupplement(cleanValues.supplement);
    setErrors({});
  };
  const [extraUserInfoRecord, setExtraUserInfoRecord] = React.useState(
    extraUserInfoModelProp
  );
  React.useEffect(() => {
    const queryData = async () => {
      const record = idProp
        ? (
            await client.graphql({
              query: getExtraUserInfo.replaceAll("__typename", ""),
              variables: { id: idProp },
            })
          )?.data?.getExtraUserInfo
        : extraUserInfoModelProp;
      setExtraUserInfoRecord(record);
    };
    queryData();
  }, [idProp, extraUserInfoModelProp]);
  React.useEffect(resetStateValues, [extraUserInfoRecord]);
  const validations = {
    supplementCategory: [],
    supplement: [],
  };
  const runValidationTasks = async (
    fieldName,
    currentValue,
    getDisplayValue
  ) => {
    const value =
      currentValue && getDisplayValue
        ? getDisplayValue(currentValue)
        : currentValue;
    let validationResponse = validateField(value, validations[fieldName]);
    const customValidator = fetchByPath(onValidate, fieldName);
    if (customValidator) {
      validationResponse = await customValidator(value, validationResponse);
    }
    setErrors((errors) => ({ ...errors, [fieldName]: validationResponse }));
    return validationResponse;
  };
  return (
    <Grid
      as="form"
      rowGap="15px"
      columnGap="15px"
      padding="20px"
      onSubmit={async (event) => {
        event.preventDefault();
        let modelFields = {
          supplementCategory: supplementCategory ?? null,
          supplement: supplement ?? null,
        };
        const validationResponses = await Promise.all(
          Object.keys(validations).reduce((promises, fieldName) => {
            if (Array.isArray(modelFields[fieldName])) {
              promises.push(
                ...modelFields[fieldName].map((item) =>
                  runValidationTasks(fieldName, item)
                )
              );
              return promises;
            }
            promises.push(
              runValidationTasks(fieldName, modelFields[fieldName])
            );
            return promises;
          }, [])
        );
        if (validationResponses.some((r) => r.hasError)) {
          return;
        }
        if (onSubmit) {
          modelFields = onSubmit(modelFields);
        }
        try {
          Object.entries(modelFields).forEach(([key, value]) => {
            if (typeof value === "string" && value === "") {
              modelFields[key] = null;
            }
          });
          await client.graphql({
            query: updateExtraUserInfo.replaceAll("__typename", ""),
            variables: {
              input: {
                id: extraUserInfoRecord.id,
                ...modelFields,
              },
            },
          });
          if (onSuccess) {
            onSuccess(modelFields);
          }
        } catch (err) {
          if (onError) {
            const messages = err.errors.map((e) => e.message).join("\n");
            onError(modelFields, messages);
          }
        }
      }}
      {...getOverrideProps(overrides, "ExtraUserInfoUpdateForm")}
      {...rest}
    >
      <TextField
        label="Supplement category"
        isRequired={false}
        isReadOnly={false}
        value={supplementCategory}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              supplementCategory: value,
              supplement,
            };
            const result = onChange(modelFields);
            value = result?.supplementCategory ?? value;
          }
          if (errors.supplementCategory?.hasError) {
            runValidationTasks("supplementCategory", value);
          }
          setSupplementCategory(value);
        }}
        onBlur={() =>
          runValidationTasks("supplementCategory", supplementCategory)
        }
        errorMessage={errors.supplementCategory?.errorMessage}
        hasError={errors.supplementCategory?.hasError}
        {...getOverrideProps(overrides, "supplementCategory")}
      ></TextField>
      <TextField
        label="Supplement"
        isRequired={false}
        isReadOnly={false}
        value={supplement}
        onChange={(e) => {
          let { value } = e.target;
          if (onChange) {
            const modelFields = {
              supplementCategory,
              supplement: value,
            };
            const result = onChange(modelFields);
            value = result?.supplement ?? value;
          }
          if (errors.supplement?.hasError) {
            runValidationTasks("supplement", value);
          }
          setSupplement(value);
        }}
        onBlur={() => runValidationTasks("supplement", supplement)}
        errorMessage={errors.supplement?.errorMessage}
        hasError={errors.supplement?.hasError}
        {...getOverrideProps(overrides, "supplement")}
      ></TextField>
      <Flex
        justifyContent="space-between"
        {...getOverrideProps(overrides, "CTAFlex")}
      >
        <Button
          children="Reset"
          type="reset"
          onClick={(event) => {
            event.preventDefault();
            resetStateValues();
          }}
          isDisabled={!(idProp || extraUserInfoModelProp)}
          {...getOverrideProps(overrides, "ResetButton")}
        ></Button>
        <Flex
          gap="15px"
          {...getOverrideProps(overrides, "RightAlignCTASubFlex")}
        >
          <Button
            children="Submit"
            type="submit"
            variation="primary"
            isDisabled={
              !(idProp || extraUserInfoModelProp) ||
              Object.values(errors).some((e) => e?.hasError)
            }
            {...getOverrideProps(overrides, "SubmitButton")}
          ></Button>
        </Flex>
      </Flex>
    </Grid>
  );
}
