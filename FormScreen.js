import { View, Text, TextInput, Button, StyleSheet, ScrollView, Image } from 'react-native';
import { useState } from 'react';

export default function Screen({ navigation }) {
    const [form, setForm] = useState({
        student_id: '',
        full_name: '',
        course: '',
        year_level: '',
        date_register: '',
    });


    const handleChange = (field, value) => {
        setForm({ ...form, [field]: value });
    };

    const handleSubmit = () => {
        navigation.navigate('Confirmation', { studentData: form });
    };

    return (
        
        <ScrollView style={styles.container}>
            <View style={styles.header1}><Text style={styles.header}>UA Student Record</Text></View>
            
            <Image source={require("./assets/logo1.png")} style={styles.logo} />

            <Text style={styles.label}>Student ID</Text>
            <TextInput
                style={styles.input}
                placeholder="Student ID"
                onChangeText={(val) => handleChange('student_id', val)} 
            />

            <Text style={styles.label}>Full Name</Text>
            <TextInput
                style={styles.input}
                placeholder="Full Name"
                onChangeText={(val) => handleChange('full_name', val)}
            />

            <Text style={styles.label}>Course</Text>
            <TextInput
                style={styles.input}
                placeholder="Course"
                onChangeText={(val) => handleChange('course', val)}
            />

            <Text style={styles.label}>Year Level</Text>
            <TextInput
                style={styles.input}
                placeholder="Year Level"
                onChangeText={(val) => handleChange('year_level', val)}
            />

            <Text style={styles.label}>Date Registered</Text>
            <TextInput
                style={styles.input}
                placeholder="YYYY-MM-DD"
                onChangeText={(val) => handleChange('date_registered', val)}
            />


            <View style={styles.button}>
                <Button title="Submit" onPress={handleSubmit} color="#FED702" />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#ffffffff',
    },
    label: {
        fontWeight: 'bold',
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginTop: 5,
        borderRadius: 5,
    },
    button: {
        marginTop: 20,
    },

    logo: {
        width: 150,
        height: 150,
        alignSelf: "center",
        marginBottom: 20,
        borderRadius: 75,
        resizeMode: "contain",
    },

    header1: {
        backgroundColor: "#011B51",
        padding: 10,
        borderRadius: 5,
        marginBottom: 20,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 5,
    },
});