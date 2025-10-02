import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useColorScheme, ScrollView } from 'react-native';

export default function ElevateCard() {
    const isDarkMode = useColorScheme() === 'dark';
  return (
    <View>
      <Text style={[styles.headingText, isDarkMode ? styles.whiteText : styles.blackText]}>ElevateCard</Text>
      <ScrollView horizontal={true} style={styles.container}>
        <View style={[styles.card , styles.elevateCard]}>
            <Text>Tap</Text>
        </View>
        <View style={[styles.card , styles.elevateCard]}>
            <Text>me</Text>
        </View>
        <View style={[styles.card , styles.elevateCard]}>
            <Text>to</Text>
        </View>
        <View style={[styles.card , styles.elevateCard]}>
            <Text>Scroll</Text>
        </View>
        <View style={[styles.card , styles.elevateCard]}>
            <Text>more...</Text>
        </View>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
    headingText: {
    fontSize: 30,
    fontWeight: "bold",
    paddingHorizontal: 8,
  },
  whiteText: {
    color: "white"
  },
  blackText: {
    color: "black"
  },
  card:{
    flex:1,
    alignItems:"center",
    justifyContent:"center",
    width:100,
    height:100,
    margin:8,
    borderRadius: 8,
    color: "#CAD5E2",
    elevation: 4,
    shadowOffset:{
        width:1,
        height:1
    },
    shadowColor:"red",
    shadowOpacity:0.5,
    shadowRadius:3,
  },
  elevateCard:{
    backgroundColor:"white",
  },
    container:{
        padding:8,

    }
})