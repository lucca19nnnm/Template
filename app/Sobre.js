import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Sobre() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>ℹ️ Sobre o App</Text>
            <Link href="/" asChild>
                <Button title="Voltar para Home ⬅️"/>
            </Link>
            <Link href="/Contato" style={styles.link}>
                <Button title="Ir para Contato ➡️"/>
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
        backgroundColor: '#f0f0f0',
        gap: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    link: {
        marginVertical: 10,
    },
});