import { View, StyleSheet } from "react-native"
import { useLayoutEffect } from "react";
import IconButton from "../../src/component/UI/IconButton";
import { useContext } from "react";
import ExpensesContext from "../../store/context/expenses-context";
import ExpensesForm from "../component/ManageExpense/ExpensesForm";
import { delateExpenses, StoreExpenses, updateExpenses } from "../utils/http";

export default function ManageExpense({route, navigation}){
    const expensesCtx = useContext(ExpensesContext);
    const editedExpenseId = route.params?.expenseId;
    const isEditing = !!editedExpenseId;
    const selectedExpense = expensesCtx.expenses.find(
         (expense) => expense.id === editedExpenseId
    );

    useLayoutEffect(()=>{
     navigation.setOptions({
        title: isEditing ? 'Edit Expense' : 'Add Expense'
     })
    }, [navigation, isEditing])

    async function deleteExpenseHandler(){
        await delateExpenses(editedExpenseId);
         expensesCtx.deleteExpense(editedExpenseId);
         navigation.goBack();
    }

    function cancelHandler(){
         navigation.goBack();
    }

    async function confirmHandler(expenseData){
         if(isEditing){
                expensesCtx.updateExpense(editedExpenseId, expenseData);
                await updateExpenses(editedExpenseId ,expenseData);
         }else{
            const id =await StoreExpenses(expenseData)
             expensesCtx.addExpense({...expenseData, id:id })
         }
         navigation.goBack();
    }

    return (
        <View style={styles.container}>
        <ExpensesForm onCancel={cancelHandler} onSubmit={confirmHandler} defaultValues={selectedExpense} submitButtonLabel={isEditing ? 'Update' : 'Add'}/>


          {isEditing && (
            <View style={styles.deleteContainer}>
                <IconButton icon='trash' size={36} color={'#8d65eaff'} onPress={deleteExpenseHandler}/>
            </View>
          )}
        </View>
    )
} 
const styles = StyleSheet.create({
    container:{
        flex: 1,
        padding: 24,
        backgroundColor: '#0867baff',
    },
   
    deleteContainer:{
        marginTop: 16,
        paddingTop: 8,
        borderTopWidth: 2,
        borderTopColor: '#a281f0',
        alignItems: 'center'
    },
  
})