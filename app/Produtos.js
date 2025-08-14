import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Sobre() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pagina de Produtos 🛒</Text>
            <Link href="/" asChild>
                <Button title="Voltar para Home ⬅️"/>
            </Link>
            <Link href="/Contato" style={styles.link}>
                <Button title="Ir para Contato ➡️"/>
            </Link>
            <Link href="/Sobre" style={styles.link}>
                <Button title="Ir para Sobre ➡️"/>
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

});