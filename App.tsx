import React from 'react';
import { StatusBar, View } from 'react-native';
import { Provider as PaperProvider } from "react-native-paper";
import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './Components/Home';
 import Rawjson from './Components/Rawjson';


const Stack : any = createNativeStackNavigator()



export default function App() {

  return (
    <>
       <View style={{flex :1}}>
        

       <Home/>
      <NavigationContainer>
        <Stack.Navigator 
        initialRouteName="Home">
          <Stack.Screen
            name="Home" component={Home}
            options={{
              headerShown: false
            }}
            />  
              <Stack.Screen
            name="RawData" component={Rawjson}
            />
             
         </Stack.Navigator>
    </NavigationContainer> 
    </View>
  </>
    
  );
}