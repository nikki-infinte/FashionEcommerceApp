import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';

const Header = () => {
  return (
    <View style={styles.container}>
      <AntDesign name="appstore1" color="#E96E6E" size={24} />
        <View>
            <Image source={require("../assets/appgirl.jpg")} style={styles.dp}/>
        </View>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    dp:{
        height:44,
        width:44,
        borderRadius:22,
    },
    container:{
        flexDirection:"row",
        justifyContent:"space-between",
    }
})