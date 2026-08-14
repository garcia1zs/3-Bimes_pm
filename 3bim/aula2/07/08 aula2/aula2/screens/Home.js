import { View, Text, Button, StyleSheet } from 'react-native';

export default function Home({ navigation }) {
    return (
        <View style={styles.container}>

            <View style={styles.header}>
                <Text style={styles.emoji}>
                    Opa!
                </Text>

                <Text style={styles.titulo}>
                    Olá, usuário!
                </Text>

                <Text style={styles.subtitulo}>
                    Seja bem-vindo ao seu aplicativo.
                </Text>
            </View>


            <View style={styles.card}>

                <Text style={styles.cardTitulo}>
                    O que você deseja fazer?
                </Text>

                <View style={styles.botao}>
                    <Button
                        title="Meu Perfil"
                        onPress={() => navigation.navigate('Perfil')}
                    />
                </View>

                <View style={styles.botao}>
                    <Button
                        title="Voltar para Login"
                        onPress={() => navigation.navigate('Login')}
                    />
                </View>

            </View>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#eef4ff',
        padding: 20,
    },

    header: {
        alignItems: 'center',
        marginTop: 50,
        marginBottom: 30,
    },

    emoji: {
        fontSize: 55,
        marginBottom: 10,
    },

    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#1e3a8a',
        marginBottom: 8,
    },

    subtitulo: {
        fontSize: 17,
        color: '#64748b',
        textAlign: 'center',
    },

    card: {
        backgroundColor: '#ffffff',
        padding: 25,
        borderRadius: 15,
        width: '100%',
        maxWidth: 400,
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        elevation: 5,
    },

    cardTitulo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#334155',
        textAlign: 'center',
        marginBottom: 25,
    },

    botao: {
        marginBottom: 15,
    },

});

