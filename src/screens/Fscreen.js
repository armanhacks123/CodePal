import { Text, View, Button } from 'react-native'
import React from 'react'

const Fscreen = (props) => {
    return (
        <View>
            <Text>Fscreen</Text>
         <Button title='go' onPress={()=> props.navigation.navigate('Second')}/>
        </View>
    )
}

export default Fscreen;

