import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: '#1E90FF' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        >
            <Stack.Screen
                name="index"
                options={{ title: 'Pagina Inicial 🪄' }}
            />
            <Stack.Screen
                name="Sobre"
                options={{ title: 'Sobre o App ℹ️' }}
            />
            <Stack.Screen
                name="Contato"
                options={{ title: 'Pagina de Contato 👤' }}
            />
            <Stack.Screen
                name="Produtos"
                options={{ title: 'Pagina de Produtos 🛒' }}
            />
        </Stack>
    );
}
