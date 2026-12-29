import { CreditCardOutlined, DollarOutlined } from "@ant-design/icons"
import { useTranslation } from "../../../lib/hook/useTranslation"
import ApplicationPath from "./ApplicationPath"

const ApplicationMenu = () => {
    const { PATH_TO_TRANSACTIONS, PATH_TO_BUDGET } = ApplicationPath
    const applicationMenu = [
        {
            key: "transactions",
            path: PATH_TO_TRANSACTIONS,
            icon: <CreditCardOutlined />,
            title: useTranslation("Transactions", "Transactions"),
        },
        {
            key: "budget",
            path: PATH_TO_BUDGET,
            icon: <DollarOutlined />,
            title: useTranslation("BudgetPlan", "Budget Plan"),
        },
    ]
    return applicationMenu
}

export default ApplicationMenu
