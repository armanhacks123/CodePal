import { } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Home from './src/screens/Home'
import Login from './src/screens/Login'
import MYscreen from './src/screens/MYscreen'
import Second from './src/screens/Second'
import Third from './src/screens/Third'
import Fourth from './src/screens/Fourth'
import Five from './src/screens/Five'
import MatchScreen from './src/screens/MatchScreen'
import Resources from './src/screens/Resources'
import Message from './src/screens/Message'
import Profile from './src/screens/Profile'



const Stack = createNativeStackNavigator()
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='Home' component={Home} />
        <Stack.Screen name='Login' component={Login} />
        <Stack.Screen name='MYscreen' component={MYscreen} options={{ headerShown: false }} />
        <Stack.Screen name='MatchScreen' component={MatchScreen} />
        <Stack.Screen name='Resources' component={Resources} />
        <Stack.Screen name='Message' component={Message} />
        <Stack.Screen name='Profile' component={Profile} options={{ headerShown: false }} />
        <Stack.Screen name='Second' component={Second} />
        <Stack.Screen name='Third' component={Third} />
        <Stack.Screen name='Fourth' component={Fourth} />
        <Stack.Screen name='Five' component={Five} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}



