import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Fourth = (props) => {
    return (
        <View>
            <Text>Fourth</Text>
            <Button title='Go five' onPress={() => props.navigation.navigate('Five')} />
        </View>
    )
}

export default Fourth;

const styles = StyleSheet.create({})