import { Button, Text, View, TextInput, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react';

const Second = (props) => {
    return (
        <View>

            <TextInput placeholder='Enter Languages Known' style={[styles.input, { marginTop: 20 }]} />
            <TextInput placeholder='Enter You Want To Learn' style={[styles.input, { marginTop: 20 }]} />
            <TextInput placeholder='Skill Level per Known Language' style={[styles.input, { marginTop: 20 }]} />
            <TextInput placeholder='Learning Goals' style={[styles.input, { marginTop: 20 }]} />
            <TextInput placeholder='Time Zone For Available' style={[styles.input, { marginTop: 20 }]} />
            <TouchableOpacity style = {styles.btnpro}>
                <Text style = {styles.btntxt}> Save</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Second;
const styles = StyleSheet.create({
    input: {
        width: "90%",
        height: 50,
        borderWidth: 0.5,

        borderRadius: 10,
        alignSelf: 'center',
        paddingLeft: 20
    },
    btnpro: {
        height: 50,
        width: 200,
        borderRadius: 10,
        borderWidth: 0.6,
        backgroundColor: 'blue',
        marginTop: 30,
        marginLeft: 90
    },
    btntxt: {
        fontSize: 20,
        color: 'white',
        marginLeft: 40,
        textAlign:'center',

        marginTop: 5,
        alignItems:'center'

    }

})

