import { useReducer, createContext, type Dispatch, type ReactNode } from "react"
import { budgetReducer, initialState, type BudgetState,  type BudgetActions} from "../reducers/BudgetReducer"

type budgetContextProps = {
    state: BudgetState,
    dispatch: Dispatch<BudgetActions>
}

type BudgetProviderProps = {
    children: ReactNode
}

export const budgetContext = createContext<budgetContextProps>(null!)

export const BudgetProvider = ({children} : BudgetProviderProps) => {

    const [state,dispatch] = useReducer(budgetReducer,initialState)

    return(
        <budgetContext.Provider
        value={{
            state,
            dispatch
        }}>
            {children}
        </budgetContext.Provider>
    )
}