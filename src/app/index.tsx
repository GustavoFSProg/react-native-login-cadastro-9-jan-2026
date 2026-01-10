import colors from "@/constants/Colors";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { Link } from "expo-router";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSignIn() {
    console.log({
      email,
      password,
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logoText}>
          DEV
          <Text style={{ color: colors.green }}>APP</Text>
        </Text>
        <Text style={styles.slogan}>O futuro da programação!!</Text>
      </View>

      <View style={styles.form}>
        <View>
          <Text style={styles.label}>Email:</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            placeholder="Digite seu email..."
          />
        </View>

        <View>
          <Text style={styles.label}>Senha:</Text>
          <TextInput
            secureTextEntry
            style={styles.input}
            placeholder="Digite sua senha..."
            value={password}
            onChangeText={setPassword}
          />
        </View>
        <Pressable onPress={handleSignIn} style={styles.button}>
          <Text style={styles.buttonText}>Entrar</Text>
        </Pressable>

        <Link style={styles.link} href="/(auth)/signup">
          <Text>Não possui Conta? Cadastre-se!</Text>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 34,
    backgroundColor: colors.zinc,
  },
  texto: {
    color: "white",
  },
  header: {
    paddingLeft: 14,
    paddingRight: 14,
  },
  logoText: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.white,
    marginBottom: 8,
  },
  slogan: {
    color: colors.white,
    fontSize: 28,
    marginBottom: 34,
  },
  form: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 24,
    paddingLeft: 34,
    paddingRight: 34,
  },
  label: {
    color: colors.zinc,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.gray,
    borderRadius: 8,
    marginBottom: 16,
    paddingHorizontal: 10,
    paddingTop: 14,
    paddingBottom: 14,
  },
  button: {
    backgroundColor: colors.green,
    paddingTop: 14,
    paddingBottom: 14,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    borderRadius: 8,
  },
  buttonText: {
    color: colors.zinc,
    fontSize: 15,
    fontWeight: "bold",
  },
  link: {
    marginTop: 16,
    textAlign: "center",
    fontSize: 14,
  },
});
