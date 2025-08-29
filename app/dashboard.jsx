import { View, Text, StyleSheet, Image } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

export default function Dashboard() {
    const { cuil } = useLocalSearchParams();
    
    // In a real app, you would fetch user data based on the CUIL
    const userData = {
        name: 'Usuario Ejemplo',
        cuil: cuil || 'Sin CUIL',
        role: 'Administrador',
        lastLogin: new Date().toLocaleDateString(),
        // Add more user data as needed
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    <Image 
                        source={{ uri: 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userData.name) }}
                        style={styles.avatar}
                    />
                </View>
                <Text style={styles.welcomeText}>¡Bienvenido de vuelta!</Text>
                <Text style={styles.userName}>{userData.name}</Text>
                <Text style={styles.userCuil}>CUIL: {userData.cuil}</Text>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>12</Text>
                    <Text style={styles.statLabel}>Tareas pendientes</Text>
                </View>
                <View style={styles.statCard}>
                    <Text style={styles.statValue}>5</Text>
                    <Text style={styles.statLabel}>Mensajes nuevos</Text>
                </View>
            </View>

            <View style={styles.menuContainer}>
                <Text style={styles.sectionTitle}>Acciones rápidas</Text>
                <View style={styles.menuGrid}>
                    <View style={styles.menuItem}>
                        <Text style={styles.menuIcon}>📋</Text>
                        <Text style={styles.menuText}>Mis tareas</Text>
                    </View>
                    <View style={styles.menuItem}>
                        <Text style={styles.menuIcon}>📊</Text>
                        <Text style={styles.menuText}>Estadísticas</Text>
                    </View>
                    <View style={styles.menuItem}>
                        <Text style={styles.menuIcon}>⚙️</Text>
                        <Text style={styles.menuText}>Configuración</Text>
                    </View>
                    <View style={styles.menuItem}>
                        <Text style={styles.menuIcon}>👥</Text>
                        <Text style={styles.menuText}>Equipo</Text>
                    </View>
                </View>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>Último inicio: {userData.lastLogin}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f7fa',
        padding: 20,
    },
    header: {
        alignItems: 'center',
        marginTop: 40,
        marginBottom: 30,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#e1e8ed',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        overflow: 'hidden',
    },
    avatar: {
        width: '100%',
        height: '100%',
    },
    welcomeText: {
        fontSize: 18,
        color: '#666',
        marginBottom: 5,
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 5,
    },
    userCuil: {
        fontSize: 16,
        color: '#7f8c8d',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    statCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        width: '48%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 5,
    },
    statLabel: {
        fontSize: 14,
        color: '#7f8c8d',
        textAlign: 'center',
    },
    menuContainer: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 15,
    },
    menuGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    menuItem: {
        width: '48%',
        padding: 15,
        backgroundColor: '#f8f9fa',
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 15,
    },
    menuIcon: {
        fontSize: 24,
        marginBottom: 8,
    },
    menuText: {
        fontSize: 14,
        color: '#2c3e50',
        textAlign: 'center',
    },
    footer: {
        alignItems: 'center',
        marginTop: 'auto',
        padding: 10,
    },
    footerText: {
        color: '#95a5a6',
        fontSize: 12,
    },
});
