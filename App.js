import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ManageExpense from './src/screens/ManageExpense';
import RecentExpenses from './src/screens/RecentExpenses';
import AllExpenses from './src/screens/AllExpenses';
import {Ionicons} from '@expo/vector-icons'
import IconButton from './src/component/UI/IconButton';
import { ExpensesContextProvider } from './store/context/expenses-context';




const Stack = createStackNavigator();
const BottomTabs = createBottomTabNavigator();



function ExpensesOverview(){
return <BottomTabs.Navigator screenOptions={({navigation})=>({
  headerStyle: {backgroundColor: '#056cc7ff'},
  headerTintColor: 'white',
  tabBarStyle: {backgroundColor:'#056cc7ff'},
  tabBarActiveTintColor:  '#023a6aff', 
  headerRight: ({tintColor}) => <IconButton icon='add' size={24} color={tintColor} onPress={() => {navigation.navigate('ManageExpense') }}/>
})}>
<BottomTabs.Screen name='RecentExpenses' component={RecentExpenses} options={{
  title: 'Recent Expense',
  tabBarLabel: 'Recent Expenses',
  tabBarIcon: ({color, size}) => <Ionicons name='hourglass' size={size} color={color}/>
}}/>
<BottomTabs.Screen name='AllExpenses' component={AllExpenses}  options={{
  title: 'All Expense',
  tabBarLabel: 'All Expenses',
  tabBarIcon: ({color, size}) => <Ionicons name='calendar' size={size} color={color}/>
}}/>
</BottomTabs.Navigator>

}

export default function App() {
  return (
   <>
    <StatusBar style="light" />
      <ExpensesContextProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{
            headerStyle: {backgroundColor: '#056cc7ff'},
            headerTintColor: 'white',
            }}>
          <Stack.Screen name='ExpensesOverview' options={{headerShown:  false}} component={ExpensesOverview}/>
          <Stack.Screen name='ManageExpense' component={ManageExpense} options={{presentation: 'modal'}}/>
          </Stack.Navigator>
       </NavigationContainer>
     </ExpensesContextProvider>
  </>
    
  );
}

