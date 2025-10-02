import react, { JSX } from "react"
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    useColorScheme,
} from "react-native"
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import FlatCards from "./components/FlatCard";
import ElevateCard from "./ElevateCard";
import FancyCard from "./FancyCard";
import ActionCard from "./components/ActionCard";
import ContactList from "./components/ContactList";

function AppPro(): JSX.Element {
    
    return (
        
       <SafeAreaView>
        <ScrollView>
        <FlatCards/>
        <ElevateCard/>
        <FancyCard/>
        <FancyCard/>
        <ActionCard/>
        <ContactList/>
        </ScrollView>
        </SafeAreaView>
        
    )
}


const styles = StyleSheet.create({
    container :{
        flex:1,
        alignItems:"center",
        justifyContent:"center"
    },

    whitetext:{
        color:"white"
    },
    blacktext:{
        color:"black"
    }
})

export default AppPro