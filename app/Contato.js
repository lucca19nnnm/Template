import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Contato() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pagina de Contato 👤</Text>
            <Link href="/" asChild>
                <Button title="Voltar para Home ⬅️"/>
            </Link>
            <Link href="/" style={styles.link}>
                <Button title="Ir para Sobre ➡️"/>
            </Link>
            <Link href="/Produtos" style={styles.link}>
                <Button title="Ir para Produtos ➡️"/> 
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0ff',
        gap: 2,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },

});