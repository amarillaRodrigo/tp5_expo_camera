import { Stack } from "expo-router";

export default function RootLayout(){
  return(
    <Stack screenOptions={{headerTitleAlign: "center"}}>
      <Stack.Screen name="index" options={{headerShown: false}}/>
      <Stack.Screen name="inicio" options={{title: "Inicio"}}/>
      <Stack.Screen name="cuil" options={{title: "Registro"}}/>
      <Stack.Screen name="camara" options={{title: "Cámara"}}/>
    </Stack>
  );
}