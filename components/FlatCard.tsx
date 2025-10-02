import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useColorScheme } from 'react-native';

export default function FlatCards() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <View>
      {/* Dynamic text color based on system theme */}
      <Text style={[isDarkMode ? styles.whiteText : styles.blackText, styles.headingText]}>FlatCards</Text>

      {/* The container uses flex-direction: "row" to lay cards horizontally */}
      <View style={styles.conatiner}>
        {/* Each card has flex: 1 to ensure equal width distribution */}
        <View style={[styles.card, styles.cardOne]}>
          <Text>Red</Text>
        </View>

        <View style={[styles.card, styles.cardTwo]}>
          <Text>Blue</Text>
        </View>

        <View style={[styles.card, styles.cardThree]}>
          <Text>Green</Text>
        </View>

        <View style={[styles.card, styles.cardTwo]}>
          <Text>Blue</Text>
        </View>

        <View style={[styles.card, styles.cardThree]}>
          <Text>Green</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  // Text Styles
  whiteText: {
    color: "white"
  },
  blackText: {
    color: "black"
  },
  headingText: {
    fontSize: 30,
    fontWeight: "bold",
    paddingHorizontal: 8,
  },

  // Container for the cards
  conatiner: {
    // NOTE: Removed flex: 1 from conatiner as it's not needed here and can cause issues.
    flex:1,
    flexDirection: "row",
    padding: 28, // Add padding to the container for better spacing
  },

  // Base Card Styles
  card: {
    flex: 1, // Crucial for equal width: Tells the card to take up an equal share of space.
    justifyContent: "center",
    alignItems: "center",
    // 💥 REMOVED: width: 100, (This conflicted with flex: 1)
    height: 100,
    borderRadius: 10,
    marginHorizontal: 4, // Use horizontal margin for spacing between cards
  },

  // Specific Card Color Styles
  cardOne: {
    backgroundColor: "red"
  },
  cardTwo: {
    backgroundColor: "blue"
  },
  cardThree: {
    backgroundColor: "green"
  }
})