import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import AllExpenses from './src/screens/AllExpenses';
import RecentExpenses from './src/screens/RecentExpenses';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ManageExpense from './src/screens/ManageExpense';




const bottonTab = createBottomTabNavigator();
const stack = createNativeStackNavigator();

export default function App() {
  // function pressed(){
  //   return(
  //     <stack.Navigator>
  //       <stack.Screen name='Expenses Screen' component={ManageExpense}/>
  //     </stack.Navigator>
  //   )
  // }
  function Expenses(){
    return(
        <bottonTab.Navigator>
          <bottonTab.Screen
             name="All Expenses"
             component={AllExpenses}
             options={({ navigation }) => ({
               headerRight: () => (
                <Ionicons
                  name="add"
                  size={25}
                  color="black"
                  style={{ marginRight: 15 }}
                  onPress={()=> navigation.navigate('Expenses Screen')}
                 />
                ),
              })}
          />

          <bottonTab.Screen 
             name="Recent Expenses"
             component={RecentExpenses}
         />
        </bottonTab.Navigator>
    )
}

  return (
        <NavigationContainer>
           <stack.Navigator>
             <stack.Screen 
               name='Main' 
               component={Expenses} 
               options={{headerShown: false }}
              />
             <stack.Screen name='Expenses Screen' component={ManageExpense}/>
           </stack.Navigator>
        </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: 'blue',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
