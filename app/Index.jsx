import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import About from "./About";
import Home from "./Home";
 const Index = ()=>{
  const stack = createNativeStackNavigator();
  return(
 
     
 

<stack.Navigator>
  <stack.Screen name="Home" component={Home}/>
  <stack.Screen name="About" component={About} />
</stack.Navigator>
     
    
   
  )
 }
 export default Index;