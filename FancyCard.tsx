import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native';

export default function FancyCard() {
    const dark = useColorScheme() === 'dark';
    // Dynamically set text color for the card's content based on system theme
    const contentColor = dark ? styles.whiteContent : styles.blackContent;

    return (
        <View>
            <Text style={[styles.headingText, dark ? styles.whiteText : styles.blackText]}>Trending Character</Text>
            
            {/* 💥 FIX: Combined Image and Text into a single View with 'card' style */}
            <View style={[styles.card, styles.elevated]}>
                
                {/* 1. Image Section */}
                <Image 
                    source={{ uri: 'https://motionbgs.com/media/5971/gojo-hollow-purple.jpg' }}
                    style={styles.cardImage} 
                />
                
                {/* 2. Text Content Section */}
                <View style={styles.cardBody}>
                    <Text style={[styles.cardTitle, contentColor]}>Gojo Satoru</Text>
                    <Text style={[styles.cardLabel, contentColor]}>Jujutsu Kaisen</Text>
                    <Text style={[styles.cardDescription, contentColor]} numberOfLines={3}>
                        Gojo Satoru is the strongest character in Jujutsu Kaisen, an exceptional Jujutsu Sorcerer known for his immense power, Six Eyes ability, and playful personality.
                    </Text>
                    <Text style={styles.cardFooter}>Read More</Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    // --- Global Text Styles ---
    headingText: {
        fontSize: 30,
        fontWeight: "bold",
        paddingHorizontal: 16, // Increased padding
        marginBottom: 10,
    },
    whiteText: {
        color: "white"
    },
    blackText: {
        color: "black"
    },
    
    // --- Card Structure and Elevation ---
    card: {
        // Combined the width/height/margin properties for the whole card
        width: 350, 
        // Removed fixed height: 200 to allow content to dictate height
        marginVertical: 10,
        marginHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#FFFFFF', // Set a default background for the card
        
        // Removed flex and flexGrow as they aren't needed for this static card
    },
    elevated: {
        elevation: 3, 
        shadowOffset: { width: 1, height: 1 }, 
        shadowColor: '#333',
        shadowOpacity: 0.2,
        shadowRadius: 4, // Increased shadow radius
    },
    
    // --- Image Style ---
    cardImage: {
        height: 200, // Fixed height for the image
        width: '100%',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },

    // --- Card Body (Text Container) ---
    cardBody: {
        padding: 15, // Padding inside the body section
    },
    
    // --- Card Content Text Styles ---
    whiteContent: { // For dark mode
        color: "#111111ff",
    },
    blackContent: { // For light mode
        color: "#1f1f1f",
    },

    cardTitle: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 2,
    },
    cardLabel: {
        fontSize: 16,
        // Make the label less prominent
        color: '#6e6e6e', 
        marginBottom: 6,
    },
    cardDescription: {
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 8,
    },
    cardFooter: {
        color: '#007AFF', // Standard blue for a link/action
        fontWeight: 'bold',
        marginTop: 5,
    }
})