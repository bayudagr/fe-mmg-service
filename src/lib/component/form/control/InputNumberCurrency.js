import React from "react"
import { useSelector } from "react-redux"
import { Form } from "antd"
import { useTranslation } from "../../../hook/useTranslation"
import InputCurrency from "../currency/InputCurrency"

function InputNumberCurrency({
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
    ...rest
}) {
    const requiredRulesIdx = rules?.findIndex((item) =>
        Object.keys(item).includes("required")
    )
    const errLabel =
        label !== undefined ? label : name !== undefined ? name : "Field"
    const LabelisRequired = useTranslation(`IsRequired`, `Is Required`)
    const errorMessage = `${errLabel} ${LabelisRequired}`

    const modifyRequiredRules = [...rules]
    if (requiredRulesIdx !== undefined && requiredRulesIdx !== -1) {
        let tempRequiredRules = { ...modifyRequiredRules[requiredRulesIdx] }
        tempRequiredRules = {
            ...tempRequiredRules,
            message: tempRequiredRules?.message || errorMessage,
        }
        modifyRequiredRules[requiredRulesIdx] = { ...tempRequiredRules }
    }

    return (
        <Form.Item
            {...formItemObj}
            label={label}
            name={name}
            className={customClassLabel}
            rules={modifyRequiredRules}
            style={styleLabel}
            {...isField}
        >
            <InputCurrency
                className={customClass}
                style={styleInput}
                {...rest}
                onChange={(value) => {
                    if (onChangeSelf) {
                        onChangeSelf(value)
                    }
                }}
            />
        </Form.Item>
    )
}

export default React.memo(InputNumberCurrency)
