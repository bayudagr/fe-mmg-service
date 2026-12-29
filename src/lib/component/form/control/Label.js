import React, { useEffect } from "react"
import { Form, Input, Typography } from "antd"

const Lbl = ({
    formItemObj,
    label,
    name,
    styleInput,
    styleLabel,
    labelType = "text",
    value = "",
    docCode = "",
    ...rest
}) => {
    return (
        <Form.Item
            {...formItemObj}
            label={label}
            name={name}
            style={{
                backgroundColor: "transparent",
                border: "none 0px",
                boxShadow: "none",
                paddingLeft: "0px",
                ...styleInput,
            }}
        >
            {labelType === "input" ? (
                <Input {...rest} style={styleInput} disabled />
            ) : (
                <Typography.Text style={{ color: "var(--grey)" }}>
                    {value}
                </Typography.Text>
            )}
        </Form.Item>
    )
}

export default React.memo(React.forwardRef(Lbl))
