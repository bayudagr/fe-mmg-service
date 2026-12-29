import { useState } from "react"

export const BudgetPlanContext = React.createContext({})

export const BudgetPlanProvider = ({ children }) => {
    const [budgetPlan, setBudgetPlan] = useState([])

    const fetchBudgetPlan = () => {
        const data = [
            {
                code: "BPL-2601-0001",
                title: "Default",
                description: "Default Plan",
                plan: [
                    {
                        budget_code: "INSTALLMENT",
                        budget_name: "Installment",
                        budget_amount: 4000000,
                    },
                    {
                        budget_code: "BILLS",
                        budget_name: "Bills",
                        budget_amount: 1000000,
                    },
                    {
                        budget_code: "DAILY_NEED",
                        budget_name: "Daily Need",
                        budget_amount: 2500000,
                    },
                    {
                        budget_code: "SAVINGS",
                        budget_name: "Savings",
                        budget_amount: 2000000,
                    },
                    {
                        budget_code: "SELF_REWARD",
                        budget_name: "Self Reward",
                        budget_amount: 500000,
                    },
                    {
                        budget_code: "UNEXPECTED",
                        budget_name: "Unexpected",
                        budget_amount: 300000,
                    },
                ],
            },
        ]

        setBudgetPlan(data)
    }

    const all_state = {
        budgetPlan,
    }

    const all_handler = {
        fetchBudgetPlan,
    }

    const provider = {
        ...all_state,
        ...all_handler,
    }

    return (
        <BudgetPlanContext.Provider value={provider}>
            {children}
        </BudgetPlanContext.Provider>
    )
}

export default BudgetPlanProvider
