import React, { useMemo } from "react"
import { Form, InputNumber } from "antd"
import { useTranslation } from "../../../hook/useTranslation"

function InpNum({
    name,
    nameForm,
    customClass,
    joinTo,
    indexJoin,
    delimiterJoin,
    customClassLabel,
    rules = [],
    label,
    styleLabel,
    styleInput,
    typeData,
    isField,
    formItemObj,
    disableReduxOnChange = false,
    onChangeSelf,
    minus = true,
    length,
    required = false,
    ...rest
}) {
    const isDisabled = rest?.disabled

    const requiredRulesIdx = rules?.findIndex((item) =>
        Object.keys(item).includes("required")
    )
    const errLabel =
        label !== undefined ? label : name !== undefined ? name : "Field"
    const LabelisRequired = useTranslation(`IsRequired`, `Is Required`)
    const errorMessage = `${errLabel} ${LabelisRequired}`

    // const modifyRequiredRules = [...rules, required && { required: true, message: `${name} ${LabelisRequired}` }];
    const modifyRequiredRules = [...rules]
    if (requiredRulesIdx !== undefined && requiredRulesIdx !== -1) {
        let tempRequiredRules = { ...modifyRequiredRules[requiredRulesIdx] }
        tempRequiredRules = {
            ...tempRequiredRules,
            message: tempRequiredRules?.message || errorMessage,
        }
        modifyRequiredRules[requiredRulesIdx] = { ...tempRequiredRules }
    }

    const ValidateNumber = (e) => {
        const { hash } = window?.location
        if (
            hash?.includes("builder") &&
            Number(e?.target?.value) === 0 &&
            e?.which === 48
        ) {
            e.preventDefault()
        }
        if (minus === false && e.which === 45) {
            e.preventDefault()
        } else {
            if (
                (e.which !== 45 && e.which !== 46 && e.which < 48) ||
                e.which > 57 ||
                e.target.value.length >= length
            ) {
                e.preventDefault()
            }
        }
    }

    const styleInputNumber = { width: "100%", ...styleInput }

    const fieldId = useMemo(() => {
        return Array.isArray(name) ? name?.join("_") : name
    }, [name])

    return (
        <Form.Item
            {...formItemObj}
            field_id={fieldId?.toString()?.toLowerCase()}
            field_id_raw={fieldId?.toString()}
            field_type="number"
            label={label}
            name={name}
            className={customClassLabel}
            rules={modifyRequiredRules}
            style={styleLabel}
            required={required}
            {...isField}
        >
            <InputNumber
                max={Infinity}
                {...rest}
                {...(rest?.isCurrency && { type: "text" })}
                className={customClass}
                style={styleInputNumber}
                onKeyPress={ValidateNumber}
                onChange={(value) => {
                    if (onChangeSelf) {
                        onChangeSelf(value)
                    }
                }}
                disabled={isDisabled}
            />
        </Form.Item>
    )
}

export default React.memo(InpNum)
