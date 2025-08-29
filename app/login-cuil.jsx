import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function LoginCuilScreen() {
    const [cuil, setCuil] = useState('');
    const router = useRouter();

    const handleContinue = () => {
        if (!cuil || cuil.length < 8) {
            Alert.alert('Error', 'Por favor ingrese un CUIL válido');
            return;
        }
        // Navigate to camera with login mode and CUIL
        router.push(`/camara?mode=login&cuil=${encodeURIComponent(cuil)}`);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Iniciar Sesión</Text>
            <Text style={styles.subtitle}>Ingrese su CUIL para continuar</Text>
            
            <TextInput
                style={styles.input}
                placeholder="Ej: 20123456789"
                value={cuil}
                onChangeText={setCuil}
                keyboardType="numeric"
                maxLength={11}
            />

            <Pressable 
                style={[styles.button, (!cuil || cuil.length < 8) && styles.buttonDisabled]}
                onPress={handleContinue}
                disabled={!cuil || cuil.length < 8}
            >
                <Text style={styles.buttonText}>Continuar</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
        color: '#666',
    },
    input: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 8,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#ddd',
    },
    button: {
        backgroundColor: '#111827',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});
