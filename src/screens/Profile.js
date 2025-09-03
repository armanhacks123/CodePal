import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import Second from './Second'

const profileimg = "https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
const Profile = (props) => {
    return (
        <View style={styles.container}>
            <Text style={styles.txt}>Profile </Text>
            <Image source={{ uri: profileimg }} style={styles.icon} />
            <TouchableOpacity style={styles.btnpro} onPress={() => props.navigation.navigate("Second")}>
                <Text style={styles.btntxt}> Create Profile</Text>
            </TouchableOpacity>

        </View>
    )
}

export default Profile;
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    icon: {
        width: 120,
        height: 120,
        marginTop: 30,
        marginLeft: 130
    },
    txt: {
        fontSize: 30,
        marginTop: 30,
        justifyContent: 'center',
        textAlign: 'center',
        alignItems: 'center'

    },
    btnpro: {
        height: 40,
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

        marginTop: 5

    }
})

