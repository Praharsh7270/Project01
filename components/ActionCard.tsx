import { StyleSheet, Text, View , Linking, Image , TouchableOpacity} from 'react-native'
import React from 'react'

export default function ActionCard() {

    function openWebsite(webLink: string) {
        // This function opens the link in the device's default browser
        Linking.openURL(webLink);
    }
    
  return (
    <View style={styles.container}>
      {/* Title for the section/screen */}
      <Text style={styles.sectionHeading}>Action Card</Text> 
      
      {/* The main card container */}
      <View style={[styles.card, styles.elevatedCard]}>
        
        {/* Card Image */}
        <Image
            source={{
                uri: "https://i.pinimg.com/736x/2c/38/1e/2c381e9ea6507fefb4cab4bfe9a8660f.jpg"
            }}
            style={styles.cardImage}
        />

        {/* Card Content Container */}
        <View style={styles.cardContentContainer}>
            
            {/* Title */}
            <Text style={styles.cardTitle}>
                What the new anime holds for us?
            </Text>
            
            {/* Body Text */}
            <View style={styles.cardBody}>
                <Text style={styles.cardLabel} numberOfLines={3}>
                    The new season of the popular anime series "Attack on Titan" is set to premiere soon. Fans are eagerly anticipating the continuation of the story, which follows the struggles of humanity as they fight against giant humanoid creatures known as Titans.
                </Text>
            </View>
            
            {/* Footer with action button */}
            <View style={styles.cardFooter}>
                <TouchableOpacity
                    onPress={() => openWebsite("https://9anime.org.lv/")}
                    style={styles.readMoreButton}
                >
                    <Text style={styles.buttonText}>Read more</Text>
                </TouchableOpacity>
            </View>

        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 8, // Added overall padding
    },
    // Renamed headingText to sectionHeading for clarity
    sectionHeading: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 8,
        color: "#f6f2f2ff",
    },
    card:{
        width: 350,
        // Removed fixed height to let content define it
        borderRadius: 8,
        marginVertical: 12,
        marginHorizontal: 'auto', // Center the card
        overflow: 'hidden', // Ensures everything respects the border radius
    }, 
    elevatedCard:{
        backgroundColor: "#202020", // Darker background for better contrast
        elevation: 5,
        shadowOffset: {
            width: 1,
            height: 4,
        },
        shadowColor: "#000000",
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    cardImage:{
        height: 180, // Slightly reduced image height
        width: '100%',
    },
    cardContentContainer: {
        padding: 15, // Padding for all text content inside the card
    },
    // New style for the card title
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#ffffff',
        marginBottom: 8,
    },
    cardBody:{
        marginBottom: 10,
    },
    // Style for the main body text
    cardLabel: {
        color: '#d0d0d0',
        fontSize: 14,
    },
    cardFooter:{
        // Footer now simply contains the button
    },
    // Styled the TouchableOpacity as a button
    readMoreButton: {
        backgroundColor: '#0f82f6',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 6,
        alignSelf: 'flex-start', // Button only takes up necessary width
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 14,
    }
})