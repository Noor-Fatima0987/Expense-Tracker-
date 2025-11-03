import { useContext } from "react";
import ExpensesOutput from "../component/ExpencesOut/ExpensesOutput";
import ExpensesContext from "../../store/context/expenses-context";


export default function AllExpenses(){

    const expensesCtx = useContext(ExpensesContext);

    return <ExpensesOutput expenses={expensesCtx.expenses} expensesPeriod="Total"/>
}