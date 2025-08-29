import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { getData } from '../utils/storage';
import { useEffect, useState } from 'react';

export default function Inicio() {
    const router = useRouter();
    const [hasRegisteredFace, setHasRegisteredFace] = useState(false);

    useEffect(() => {
        checkFaceRegistration();
    }, []);

    const checkFaceRegistration = async () => {
        const registered = await getData('hasRegisteredFace');
        setHasRegisteredFace(registered === 'true');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bienvenido</Text>
            
            <View style={styles.buttonContainer}>
                <Pressable 
                    style={[styles.button, styles.primaryButton]}
                    onPress={() => router.push('/cuil')}
                >
                    <Text style={styles.buttonText}>Registrarme</Text>
                </Pressable>
                <Pressable 
                    style={[styles.button, styles.primaryButton]}
                    onPress={() => router.push('/login-cuil')}
                >
                    <Text style={styles.buttonText}>Reconocerme</Text>
                </Pressable>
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
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
    },
    buttonContainer: {
        width: '100%',
        maxWidth: 300,
        gap: 15,
    },
    button: {
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    primaryButton: {
        backgroundColor: '#111827',
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});