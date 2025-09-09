import { View, Text, Button, StyleSheet, Image } from 'react-native';

export default function Screens({ route, navigation }) {
    const { studentData } = route.params;

    return (
        <View style={styles.container}>
            <Image source={require("./assets/logo1.png")} style={styles.logo} />
            <Text style={styles.success}>Student Added Successfully!</Text>
            <Text style={styles.details}>Student ID: {studentData.student_id}</Text>
            <Text style={styles.details}>Full Name: {studentData.full_name}</Text>
            <Text style={styles.details}>Course: {studentData.course}</Text>
            <Text style={styles.details}>Year Level: {studentData.year_level}</Text>
            <Text style={styles.details}>Date Registered: {studentData.date_registered}</Text>

            <View style={styles.button}>
                <Button title="Go Back" onPress={() => navigation.goBack()} color="#011B51" />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    success: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'green' ,
        marginBottom: 15,
    },
    details: {
        fontSize: 16,
        marginBottom: 5,
        color: '#333',
    },
    button: {
        marginTop: 20,
        width: 200,
    },

    logo: {
        width: 150,
        height: 150,
        alignSelf: "center",
        marginBottom: 20,
        borderRadius: 75,
        resizeMode: "contain",
    },
});