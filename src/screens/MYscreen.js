import { Button, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'

const imageNotification = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcXrDYIdCrdQoXJZCETkOEUsuKoAo-DfJ14A&s"
const homeicon = "https://cdn-icons-png.flaticon.com/128/9073/9073032.png"
const resource = "https://cdn-icons-png.flaticon.com/128/15158/15158685.png"
const message = "https://cdn-icons-png.flaticon.com/128/9449/9449200.png"
const profile = "https://cdn-icons-png.flaticon.com/128/3177/3177440.png"
const profileicon = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
const MYscreen = (props) => {

    return (



        <View style={styles.container}>
            <ScrollView>
                <View>
                    <View style={styles.header}>
                        <Text style={styles.txt}>Code Pal</Text>
                        <Image source={{ uri: imageNotification }} style={styles.notifi} />

                    </View>
                    <Text style={styles.weltxt}> Level Up Your Coding Skills with Code Pal</Text>
                    <TextInput placeholder=' Enter Language You Know' style={styles.input} />
                    <TextInput placeholder=' Enter Language You Want To Learn' style={styles.input} />
                    <TouchableOpacity style={styles.matchbtn} onPress={() => props.navigation.navigate('MatchScreen')}>
                        <Text style={styles.txt1}> Find Matches</Text>
                    </TouchableOpacity>
                    <Text style={styles.txt}>
                        Top Learner
                    </Text>
                    <View style={{ marginTop: 20, alignItems: 'center' }}>
                        <Image resource={{ uri: profileicon }} style={styles.docimg} />
                        <Text style={styles.know}> Know : Java</Text>
                        <Text style={styles.learn}> Learn : Python</Text>


                    </View>





                </View>
            </ScrollView>

            <View style={styles.BottomView}>
                <TouchableOpacity onPress={() => props.navigation.navigate('MYscreen')}>
                    <Image source={{ uri: homeicon }} style={styles.icon} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => props.navigation.navigate('Resources')}>
                    <Image source={{ uri: resource }} style={styles.icon} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => props.navigation.navigate('Message')}>
                    <Image source={{ uri: message }} style={styles.icon} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => props.navigation.navigate('Profile')}>
                    <Image source={{ uri: profile }} style={styles.icon} />
                </TouchableOpacity>



            </View>




        </View>


    )
}

export default MYscreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    header: {
        width: 390,
        height: 60,
        backgroundColor: '#00bfff',
        marginTop: 30,
        borderRadius: 10,
        borderWidth: 0.6,

    },
    notifi: {
        width: 40,
        height: 10,
        alignSelf: 'flex-end',
        marginRight: 10,

    },
    txt: {
        fontSize: 30,
        marginLeft: 20

    },
    weltxt: {
        fontSize: 30,
        marginTop: 30,
        color: 'black'
    },
    input: {
        width: "90%",
        height: 50,
        borderWidth: 0.5,
        marginTop: 30,
        borderRadius: 10,
        alignSelf: 'center',
        paddingLeft: 20
    },
    matchbtn: {
        width: 350,
        height: 50,
        backgroundColor: '#00bfff',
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
    BottomView: {
        width: '90%',
        height: 60,
        borderRadius: 10,
        elevation: 5,
        position: 'absolute',
        bottom: 20,
        backgroundColor: '#fff',
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-evenly'
    },
    icon: {
        width: 30,
        height: 30
    },
    docimg: {
        width: 90,
        height: 30,
        borderRadius: 10,
        alignSelf: 'center',
        marginTop: 20
    },
    know: {
        fontSize: 16,
        fontWeight: '700',
        alignSelf: 'center',
        marginTop: 10

    },
    learn: {
        fontSize: 16,
        fontWeight: '600',
        alignSelf: 'center',
        color: 'green',
        backgroundColor: '#f2f2f2',
        marginTop: 6,
        padding: 5,
        borderRadius: 10
    },


})