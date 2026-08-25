import React from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function Login({ navigation }) {
    return (
        <View style={styles.container}>
            <View style={styles.formContainer}>
            <Text style={styles.title}>Tela de Login</Text>
            <TextInput
                style={styles.input}
                placeholder="Digite seu usuário"
                placeholderTextColor="#999"
                autoCapitalize="none"

            />
            <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                placeholderTextColor="#999"
                secureTextEntry={true} // Esconde os caracteres da senha
                autoCapitalize="none"

            />
            <Button
                title="Entrar"
                onPress={() => navigation.navigate('Home')}
            />
        </View>
         </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#d6cd80ff'
    },
    formContainer:{
        width:'100%',
        maxWidth: 400,
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        marginBottom: 20
    },

    input: {
        width:'100%',
        backgroundColor: '#f5f5f5',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        marginBottom: 20,
        color: '#333',
    },
});






