import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, ActivityIndicator, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { storeData } from '../utils/storage';
import { API_URL } from '../config';

export default function Camara() {
    console.log('[Camara] Component mounted');
    const router = useRouter();
    const { mode, cuil: cuilParam } = useLocalSearchParams();
    console.log(`[Camara] Mode: ${mode}, CUIL: ${cuilParam}`);
    const [permission, requestPermission] = useCameraPermissions();
    const [ready, setReady] = useState(false);
    const [processing, setProcessing] = useState(false);
    const cameraRef = useRef(null);

    useEffect(() => {
        console.log('[useEffect] Permission state changed:', permission);
        if (!permission?.granted) {
            console.log('[useEffect] Requesting camera permission');
            requestPermission();
        }
    }, [permission]);

    const handleTakePicture = async () => {
        console.log('[handleTakePicture] Taking picture...');
        if (!ready || processing) {
            console.log(`[handleTakePicture] Not ready or already processing. Ready: ${ready}, Processing: ${processing}`);
            return;
        }
        setProcessing(true);
        console.log(`[handleTakePicture] Mode: ${mode}`);

        try {
            const photo = await cameraRef.current?.takePictureAsync({
                quality: 0.8,
                base64: false,
                exif: false
            });

            if (mode === 'login') {
                await handleLogin(photo);
            } else if (mode === 'register' && cuilParam) {
                await handleRegister(photo);
            }
        } catch (error) {
            console.error('Error al tomar la foto:', error);
            Alert.alert('Error', 'No se pudo tomar la foto');
            setProcessing(false);
        }
    };

    const handleRegister = async (photo) => {
        console.log('[handleRegister] Starting registration');
        console.log(`[handleRegister] CUIL: ${cuilParam}`);
        console.log(`[handleRegister] Photo URI: ${photo.uri}`);
        try {
            if (!cuilParam) {
                throw new Error('CUIL is required for registration');
            }
            const formData = new FormData();
            formData.append('cuil', decodeURIComponent(cuilParam));
            
            console.log('[handleRegister] Converting photo to blob...');
            const photoResponse = await fetch(photo.uri);
            const blob = await photoResponse.blob();
            console.log('[handleRegister] Blob created, size:', blob.size, 'bytes');
            formData.append('image', blob, 'face.jpg');
            console.log('[handleRegister] Sending registration request to API...');

            // Let the browser set the Content-Type header with the boundary parameter
            const response = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'skip_zrok_interstitial': 'true',
                },
                body: formData,
            });

            const result = await response.json();
            console.log('[handleRegister] API Response:', result);

            if (!response.ok) {
                throw new Error(result.message || 'Failed to register');
            }

            console.log('[handleRegister] Registration successful, updating local storage');
            await storeData('hasRegisteredFace', 'true');
            console.log('[handleRegister] Local storage updated');
            Alert.alert('Éxito', result.message || 'Rostro registrado correctamente');
            console.log('[handleRegister] Navigating to /inicio');
            router.replace('/inicio');

        } catch (error) {
            console.error('Error en el registro:', error);
            Alert.alert('Error', 'Error al registrar el rostro');
        } finally {
            setProcessing(false);
        }
    };

    const handleLogin = async (photo) => {
        console.log('[handleLogin] Starting face recognition');
        console.log(`[handleLogin] Photo URI: ${photo.uri}`);
        
        try {
            const formData = new FormData();
            
            console.log('[handleLogin] Converting photo to blob...');
            const photoResponse = await fetch(photo.uri);
            const blob = await photoResponse.blob();
            console.log('[handleLogin] Blob created, size:', blob.size, 'bytes');
            formData.append('image', blob, 'face.jpg');
            
            console.log('[handleLogin] Sending recognition request to API...');
            const recognitionResponse = await fetch(`${API_URL}/recognize`, {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'skip_zrok_interstitial': 'true',
                },
                body: formData,
            });

            const result = await recognitionResponse.json();
            console.log('[handleLogin] API Response:', result);

            if (!recognitionResponse.ok) {
                throw new Error(result.message || 'Error al reconocer el rostro');
            }

            // Check if we have a match with the provided CUIL
            const matches = result.matches || [];
            const providedCuil = cuilParam ? decodeURIComponent(cuilParam) : null;
            
            // Set a small timeout to ensure UI is ready to show alerts
            await new Promise(resolve => setTimeout(resolve, 100));
            
            if (providedCuil) {
                // Verify if the provided CUIL matches any of the recognized faces
                const isMatch = matches.some(cuil => cuil === providedCuil);
                
                if (isMatch) {
                    // Navigate to dashboard with CUIL after successful recognition
                    return router.replace({
                        pathname: '/dashboard',
                        params: { cuil: providedCuil }
                    });
                } else {
                    // Show alert and wait for it to be dismissed
                    await new Promise((resolve) => {
                        Alert.alert(
                            'Usuario no reconocido',
                            'El CUIL ingresado no pertenece a ninguna persona de la foto. Por favor, verifica el CUIL o intenta con otra foto.',
                            [
                                {
                                    text: 'Entendido',
                                    onPress: resolve,
                                    style: 'cancel',
                                },
                            ],
                            { cancelable: false }
                        );
                    });
                }
            } else {
                // If no CUIL was provided (for backward compatibility)
                const matchedCuil = matches.find(cuil => cuil !== 'unknown');
                if (matchedCuil) {
                    Alert.alert('¡Reconocido!', `Usuario reconocido correctamente. CUIL: ${matchedCuil}`);
                    return router.replace('/inicio');
                } else {
                    await new Promise((resolve) => {
                        Alert.alert(
                            'No reconocido', 
                            'No se encontró coincidencia para el rostro capturado',
                            [
                                {
                                    text: 'Entendido',
                                    onPress: resolve,
                                    style: 'cancel',
                                },
                            ],
                            { cancelable: false }
                        );
                    });
                }
            }
            
        } catch (error) {
            console.error('Error en el reconocimiento:', error);
            await new Promise((resolve) => {
                Alert.alert(
                    'Error', 
                    'No se pudo reconocer el rostro',
                    [
                        {
                            text: 'Aceptar',
                            onPress: resolve,
                            style: 'default',
                        },
                    ],
                    { cancelable: false }
                );
            });
        } finally {
            setProcessing(false);
        }
    };

    console.log('[Render] Permission state:', permission);
    if (!permission) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator />
            </View>
        );
    }

    if (!permission.granted) {
        console.log('[Render] Camera permission not granted');
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
                <Text style={{ textAlign: 'center', marginBottom: 20 }}>
                    Necesitamos permiso para usar la cámara
                </Text>
                <Pressable
                    onPress={requestPermission}
                    style={{ backgroundColor: '#111827', padding: 15, borderRadius: 10 }}
                >
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Conceder permiso</Text>
                </Pressable>
            </View>
        );
    }

    console.log('[Render] Rendering camera view');
    return (
        <View style={{ flex: 1 }}>
            <CameraView
                ref={cameraRef}
                style={{ flex: 1 }}
                facing="front"
                onCameraReady={() => setReady(true)}
            />
            <View style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: 20,
                backgroundColor: 'rgba(0,0,0,0.5)',
                alignItems: 'center'
            }}>
                <Text style={{ color: 'white', marginBottom: 10, textAlign: 'center' }}>
                    {mode === 'login' 
                        ? 'Ubica tu rostro para reconocerte' 
                        : 'Toma una foto clara de tu rostro para el registro'}
                </Text>
                <Pressable
                    onPress={handleTakePicture}
                    disabled={!ready || processing}
                    style={{
                        backgroundColor: ready && !processing ? 'white' : '#ccc',
                        padding: 15,
                        borderRadius: 10,
                        width: '80%',
                        alignItems: 'center'
                    }}
                >
                    <Text style={{ fontWeight: 'bold' }}>
                        {processing ? 'Procesando...' : 'Tomar foto'}
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}