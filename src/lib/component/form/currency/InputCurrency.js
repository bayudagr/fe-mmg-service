import React, { useEffect, useState, useMemo } from "react"
import { NumericFormat } from "react-number-format"
import useNumberSeparator from "../helper/hook/useNumberSeparator"

/**
 * @typedef InputNumberCurrencyProps
 * @property {number} [value]
 * @property {(value: number) => void} [onChange]
 * @property {string} [className]
 * @property {React.CSSProperties} [style]
 * @property {React.CSSProperties} [inputStyle]
 * @property {boolean} [disabled]
 * @property {boolean} [readOnly]
 * @property {number} [min]
 * @property {number} [max]
 * @property {array} [rules]
 * @property {string} [prefix]
 * @property {string} [suffix]
 * @property {number} [decimalScale]
 * @property {(value: number) => void} [onBlur]
 * @property {string} [currencyCode]
 * @property {boolean} [isFetchCurrencyList]
 */

/**
 * @param {InputNumberCurrencyProps} props
 * @param {import('react').ForwardedRef<any>} ref
 */
function InputCurrency(props, ref) {
    const currencyCode = props?.currencyCode

    const { thousand_separator, decimal_separator } = useNumberSeparator()

    const resultDecimalScale = useMemo(() => {
        if (typeof props?.decimalScale === "number") {
            return props.decimalScale
        }

        return 2
    }, [currencyCode, props?.decimalScale])

    const [value, setValue] = useState(props.value)
    const [isFocused, setIsFocused] = useState(false)
    const wrapperClassName = useMemo(
        () =>
            [
                "ant-input-number",
                "ant-input-number-outlined",
                ...(props.className ? [props.className] : []),
                ...(isFocused ? ["ant-input-number-focused"] : []),
                ...(props.disabled ? ["ant-input-number-disabled"] : []),
            ].join(" "),
        [isFocused, props.disabled]
    )

    /** @type {(values: import("react-number-format").NumberFormatValues) => void} */
    const withValueLimit = ({ floatValue }) => {
        if (floatValue == null) return true // handle undefined and null

        const { min, max } = props

        if (typeof min === "number" && floatValue < min) return false
        if (typeof max === "number" && floatValue > max) return false

        return true
    }

    /** @type {(values: import("react-number-format").NumberFormatValues) => void} */
    const onChange = ({ floatValue, formattedValue }) => {
        let resultValue = 0
        try {
            resultValue = parseFloat(
                formattedValue
                    .replaceAll(thousand_separator, "")
                    .replace(decimal_separator, ".")
            )
            if (Number.isNaN(resultValue)) resultValue = floatValue
        } catch (_) {
            resultValue = floatValue
        }
        setValue(resultValue)

        if (props.onChange) {
            props.onChange(resultValue)
        }
    }

    useEffect(() => {
        setValue(props.value)
    }, [props.value])

    return (
        <div className={wrapperClassName} style={props.style || null}>
            <div className="ant-input-number-input-wrap">
                <NumericFormat
                    ref={ref}
                    {...(typeof resultDecimalScale === "number" && {
                        decimalScale: resultDecimalScale,
                        fixedDecimalScale: true,
                    })}
                    style={{
                        border: 0,
                        textAlign: "right",
                        ...props.inputStyle,
                    }}
                    className="ant-input-number-input"
                    value={value}
                    placeholder={props?.placeholder}
                    decimalSeparator={decimal_separator}
                    thousandSeparator={thousand_separator}
                    thousandsGroupStyle="thousand"
                    onValueChange={onChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => {
                        setIsFocused(false)
                        props.onBlur?.(value)
                    }}
                    disabled={props.disabled}
                    readOnly={props.readOnly}
                    prefix={props.prefix}
                    suffix={props.suffix}
                    name={props?.name}
                    {...((props.min != null || props.max != null) && {
                        isAllowed: withValueLimit,
                    })}
                />
            </div>
        </div>
    )
}

InputCurrency = React.memo(React.forwardRef(InputCurrency))

export default InputCurrency
