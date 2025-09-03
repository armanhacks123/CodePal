import { StyleSheet, Text, TouchableOpacity, View, TextInput } from 'react-native'
import React, { useState } from 'react'



const Login = (props) => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmpassword, setConfirmPassword] = useState('')
    return (
        <View>
            <Text style = {styles.txt}>SignUp</Text>
            <TextInput placeholder='Enter Name' style={[styles.input, { marginTop: 20 }]}
                value={name} onChangeText={txt => setName(txt)} />
            <TextInput placeholder='Enter Email' style={[styles.input, { marginTop: 20 }]}
                value={email} onChangeText={txt => setEmail(txt)} />
            <TextInput placeholder='Enter Password' style={[styles.input, { marginTop: 20 }]}
                value={password} onChangeText={txt => setPassword(txt)} />
            <TextInput placeholder='Enter Confirm  Password' style={[styles.input, { marginTop: 20 }]}
                value={confirmpassword} onChangeText={txt => setConfirmPassword(txt)} />
            <TouchableOpacity onPress={() => props.navigation.navigate("MYscreen")} style={styles.login}>
                <Text style={styles.txt1}> SignUp</Text>

            </TouchableOpacity>

        </View>
    )
}

export default Login;
const styles = StyleSheet.create({
    input: {
        width: "90%",
        height: 50,
        borderWidth: 0.5,

        borderRadius: 10,
        alignSelf: 'center',
        paddingLeft: 20
    },
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    txt: {
        fontSize: 30,
        color: 'black',
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center'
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



})

