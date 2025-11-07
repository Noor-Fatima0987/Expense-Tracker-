import axios from "axios";

const BackEnd_Url='https://react-native0987-default-rtdb.firebaseio.com';

export async function StoreExpenses(expensesData){
    const respones = await axios.post(BackEnd_Url+'/expensesone.json',
        expensesData
    )
    const id =respones.data.name;
    return id;

}
export async function fetchExpenses() {
  const response = await axios.get(BackEnd_Url + '/expensesone.json');
  
  const expenses = [];
  console.log(response.data);

  for (const key in response.data) {
    const expenseObj = {
      id: key,
      amount: response.data[key].amount,
      date: new Date(response.data[key].date),
      description: response.data[key].description,
    };
    expenses.push(expenseObj);
  }

  return expenses;
}
export  function updateExpenses(id,expensesData){
   return axios.put(BackEnd_Url+`/expensesone/${id}.json`,expensesData)
}

export function delateExpenses(id){
    return axios.delete(BackEnd_Url+`/expensesone/${id}.json`)
}
