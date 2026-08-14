import { View, Text, Button, StyleSheet } from 'react-native';

export default function Perfil({ navigation }) {
    return (
        <View style={styles.container}>

            <Text style={styles.avatar}>👤</Text>

            <Text style={styles.titulo}>
                Meu Perfil
            </Text>

            <Text style={styles.nome}>
                Usuário
            </Text>

            <Text style={styles.email}>
                usuario@email.com
            </Text>

            <View style={styles.button}>
                <Button
                    title="Voltar para Home"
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
        backgroundColor: '#f5f5f5',
    },

    avatar: {
        fontSize: 70,
        marginBottom: 15,
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },

    nome: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#444',
    },

    email: {
        fontSize: 16,
        color: '#777',
        marginBottom: 30,
    },

    button: {
        width: 220,
    },
});