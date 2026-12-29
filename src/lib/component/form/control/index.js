import React from "react"
import Input from "./Input"
import InputNumber from "./InputNumber"
import Radio from "./Radio"
import Checkbox from "./Checkbox"
import Select from "./Select"
import Date from "./Date"
import Textarea from "./Textarea"
import DateRange from "./DateRange"
import InputNumberCurrency from "./InputNumberCurrency"
import Label from "./Label"

const Control = (props) => {
    switch (props?.type) {
        case "text":
            return <Input {...props} />
        case "label":
            return <Label {...props} />
        case "number":
            return <InputNumber {...props} />
        case "currency":
            return <InputNumberCurrency {...props} />
        case "textarea":
            return <Textarea {...props} />
        case "radio":
            return <Radio {...props} />
        case "checkbox":
            return <Checkbox {...props} />
        case "select":
            return <Select {...props} />
        case "date":
            return <Date {...props} />
        case "daterange":
            return <DateRange {...props} />
        default:
            return (
                <p style={{ color: "orange" }}>
                    Your type component is not found!
                </p>
            )
    }
}

export default React.memo(React.forwardRef(Control))
