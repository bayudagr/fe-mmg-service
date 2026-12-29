/* 
    SEPARATOR_TYPE:
    1 = 1,000.00
    2 = 1.000,00
    3 = 1 000,00
    4 = 1'000,00
    5 = 1000.00
    6 = 1000,00
*/

export const getNumberSeparator = () => {
    const SEPARATOR_TYPE = 2
    let thousand_separator = ","
    let decimal_separator = "."
    switch (SEPARATOR_TYPE?.toString()) {
        case "2":
            thousand_separator = "."
            decimal_separator = ","
            break
        case "3":
            thousand_separator = " "
            decimal_separator = ","
            break
        case "4":
            thousand_separator = "'"
            decimal_separator = ","
            break
        case "5":
            thousand_separator = ""
            decimal_separator = "."
            break
        case "6":
            thousand_separator = ""
            decimal_separator = ","
            break
        default:
            thousand_separator = ","
            decimal_separator = "."
    }
    return { thousand_separator, decimal_separator }
}

const useNumberSeparator = getNumberSeparator

export default useNumberSeparator
