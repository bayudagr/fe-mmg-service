import React from "react"
import { Form, Grid, Select } from "antd"
import { useTranslation } from "../../../hook/useTranslation"

const { Option } = Select

const Slt = ({
    formItemObj,
    label,
    name,
    styleInput,
    styleLabel,
    buttonType,
    optionList = [],
    customClassLabel,
    rules = [],
    ...rest
}) => {
    const isRequired =
        rules?.filter((item) => item.required === true)?.length > 0
    const placeholder =
        rest.placeholder !== undefined
            ? rest.placeholder
            : isRequired
            ? "-- Select One --"
            : "Not Specify"
    const options = optionList?.map((val, i) => (
        <Option value={val?.VALUE} key={i}>
            {val?.LABEL}
        </Option>
    ))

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
        >
            <Select {...rest} style={styleInput} placeholder={placeholder}>
                {options}
            </Select>
        </Form.Item>
    )
}

export default React.memo(React.forwardRef(Slt))
