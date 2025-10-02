import react from 'react';


import {
  View,//like a div in web development
  Text,//like a span in web development
  //like a wrapper for safe area insets

} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';


function App(){
  return(
    <SafeAreaView>
    <View>
      <Text>Hello World</Text>
      <Text>Hello World</Text>
      <Text>Hello World</Text>
      <Text>Hello World</Text>
    </View>
  </SafeAreaView>
  )
}

export default App;