import { StyleSheet, Text, View, ScrollView, Image } from 'react-native'
import React from 'react'

// Define the type for a single contact (optional but good practice)
interface Contact {
    uid: string;
    name: string;
    phone: string;
    email: string;
    image: string; // The URL for the profile picture
}

export default function ContactList() {

    // Array of contacts with random profile pictures
    const contacts: Contact[] = [
        {
            uid: "1",
            name: "John Doe",
            phone: "+1234567890",
            email: "johndoe@example.com",
            image: "https://avatar.iran.liara.run/public/boy?username=JohnDoe"
        },
        {
            uid: "2",
            name: "Alice Smith",
            phone: "+1987654321",
            email: "alice.s@example.com",
            image: "https://avatar.iran.liara.run/public/girl?username=AliceSmith"
        },
        {
            uid: "3",
            name: "Robert Brown",
            phone: "+442012345678",
            email: "robert.b@example.com",
            image: "https://avatar.iran.liara.run/public/boy?username=RobertBrown"
        },
        {
            uid: "4",
            name: "Emily Clark",
            phone: "+61412345678",
            email: "emily.c@example.com",
            image: "https://avatar.iran.liara.run/public/girl?username=EmilyClark"
        },
        {
            uid: "5",
            name: "David Wilson",
            phone: "+493098765432",
            email: "david.w@example.com",
            image: "https://avatar.iran.liara.run/public/boy?username=DavidWilson"
        },
        {
            uid: "6",
            name: "Maria Garcia",
            phone: "+34912345678",
            email: "maria.g@example.com",
            image: "https://avatar.iran.liara.run/public/girl?username=MariaGarcia"
        },
        {
            uid: "7",
            name: "Chris Lee",
            phone: "+81312345678",
            email: "chris.l@example.com",
            image: "https://avatar.iran.liara.run/public/boy?username=ChrisLee"
        },
        {
            uid: "8",
            name: "Sarah Chen",
            phone: "+861012345678",
            email: "sarah.c@example.com",
            image: "https://avatar.iran.liara.run/public/girl?username=SarahChen"
        },
        {
            uid: "9",
            name: "James Taylor",
            phone: "+551112345678",
            email: "james.t@example.com",
            image: "https://avatar.iran.liara.run/public/boy?username=JamesTaylor"
        },  
    ];

  return (
    <View>
        <Text style={styles.headingText}>Contact List</Text>
        <ScrollView style={styles.container} scrollEnabled={false}>
            {contacts.map(({uid,name,phone,email,image}) => (
                <View key={uid} style={styles.UserCard}>
                    <Image 
                        source={{uri:image}}
                        style={styles.UserCardImage}
                    />
                    <View>
                        <Text style={styles.UserCardName}>{name}</Text>
                    <Text style={styles.UserCardPhone}>{phone}</Text>
                    <Text style={styles.UserCardEmail}>{email}</Text>
                    </View>
                </View>
            ))}
        </ScrollView>
    </View>
  )
}

// --- Styles ---
const styles = StyleSheet.create({
    headingText:{
        fontSize:24,
        fontWeight:"bold",
        margin:10,
        color:"#f6f2f2ff"
    },
    container:{
        paddingHorizontal:16,
    },
    UserCard:{
        flex:1,
        flexDirection:"row",
        alignItems:"center",
        marginRight:14,
        marginBottom:13,
        backgroundColor:"#1e1e1eff",
        padding:10,
        borderRadius:8,
    },
    UserCardImage:{
        width:60,
        height:60,
        borderRadius:30,
    },
    UserCardName:{
        fontSize:18,
        fontWeight:"bold",
        color:"#f6f2f2ff",
        marginLeft:10,
    },
    UserCardPhone:{
        fontSize:14,
        color:"#f6f2f2ff",
        marginLeft:10,
    },
    UserCardEmail:{
        fontSize:12,
        color:"#f6f2f2ff",
        marginLeft:10,
    }
})