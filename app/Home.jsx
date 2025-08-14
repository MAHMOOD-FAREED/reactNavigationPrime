import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
 const Home = ({ navigation })=>{
  return(
    

    <View>
   <Text style = {styles.textStyle}>
      Home  screen
   </Text>
   <Button title="About Screen"  onPress={ () => navigation.navigate('About')}/>
    </View>
     
  )
 };
 const styles = StyleSheet.create({
  textStyle:{
    padding:40
  }
 })
 export default Home;