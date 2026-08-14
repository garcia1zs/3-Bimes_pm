import { View, Text, TextInput, Button, Image, StyleSheet } from 'react-native';

export default function Login({ navigation }) {
    return (
        <View style={styles.container}>

            <Image
                source={{
                    uri: 'https://reactnative.dev/docs/assets/p_cat1.png'
                }}
                style={styles.image}
            />

            <Text style={styles.titulo}>
                Bem-vindo!
            </Text>

            <Text style={styles.texto}>
                Faça login para continuar
            </Text>

            <Text style={styles.label}>
                E-mail
            </Text>

            <TextInput
                placeholder="fulano@hotmail.com"
                style={styles.input}
            />

            <Text style={styles.label}>
                Senha
            </Text>

            <TextInput
                placeholder="Digite sua senha"
                style={styles.input}
            />

            <View style={styles.button}>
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
        backgroundColor: '#eef4ff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },

    image: {
        width: 150,
        height: 150,
        marginBottom: 20,
    },

    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#1e3a8a',
        marginBottom: 10,
    },

    texto: {
        fontSize: 16,
        color: '#666',
        marginBottom: 30,
    },

    label: {
        width: '90%',
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },

    input: {
        width: '90%',
        height: 45,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
        marginBottom: 20,
    },

    button: {
        width: '90%',
        marginTop: 10,
    },
});