import { Button, StyleSheet, Text, TouchableOpacity, View, TextInput } from 'react-native'
import React, { useState } from 'react';

const Home = (props) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    return (
        <View>
            <TextInput
                placeholder='Enter Email'
                style={styles.input}
                value={email}
                onChangeText={txt => setEmail(txt)}
            />
            <TextInput
                placeholder='Enter Password'
                style={styles.input}
                value={password}
                onChangeText={txt => setPassword(txt)}
            />
            <TouchableOpacity style={styles.login} onPress={() => navigation.navigate("Login")}>
                <Text style={styles.txt1}>Login</Text>
            </TouchableOpacity>
            <Text style={styles.Orlogin} onPress={() => props.navigation.navigate("Login")}>Or SignUp</Text>


        </View>
    )
}

export default Home;

const styles = StyleSheet.create({
    input: {
        width: "90%",
        height: 50,
        borderWidth: 0.5,
        marginTop: 30,
        borderRadius: 10,
        alignSelf: 'center',
        paddingLeft: 20
    },
    login: {
        width: 350,
        height: 50,
        backgroundColor: 'purple',
        marginLeft: 30,
        borderRadius: 20,
        marginTop: 30
    },
    txt1: {
        fontSize: 20,
        alignSelf: 'center',
        marginTop: 10,
        color: 'white'
    },
    Orlogin: {
        fontSize: 20,
        color: 'black',
        marginTop: 10,
        alignSelf: 'center',
        textDecorationLine: 'underline'
    }
})