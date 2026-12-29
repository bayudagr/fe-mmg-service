import React from "react"
import { Form, Radio } from "antd"
import { useTranslation } from "../../../hook/useTranslation"

const Rdo = ({
    formItemObj,
    label,
    name,
    styleInput,
    styleLabel,
    buttonType,
    optionList = [],
    rules = [],
    ...rest
}) => {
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
            style={styleLabel}
            rules={modifyRequiredRules}
        >
            <Radio.Group
                {...rest}
                style={styleInput}
                options={optionList}
                optionType={buttonType ? "button" : ""}
                // value={objInput?.name}
            />
        </Form.Item>
    )
}

export default React.memo(React.forwardRef(Rdo))
