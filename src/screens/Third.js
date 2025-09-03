import { Button, Text, View } from 'react-native'
import React from 'react'

const Third = (props) => {
    return (
        <View>
            <Text>Third</Text>
            <Button title='Go fourth' onPress={() => props.navigation.navigate('Fourth')} />
        </View>
    )
}

export default Third;

