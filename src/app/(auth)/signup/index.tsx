import colors from "@/constants/Colors";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function SignUp() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </Pressable>
        <Text style={styles.logoText}>
          DEV
          <Text style={{ color: colors.green }}>APP</Text>
        </Text>
        <Text style={styles.slogan}>Criar uma Conta!</Text>
      </View>

      <View style={styles.form}>
        <View>
          <Text style={styles.label}>Nome Completo:</Text>
          <TextInput style={styles.input} placeholder="Nome Completo..." />
        </View>
        <View>
          <Text style={styles.label}>Email:</Text>
          <TextInput style={styles.input} placeholder="Digite seu email..." />
        </View>

        <View>
          <Text style={styles.label}>Senha:</Text>
          <TextInput
            secureTextEntry
            style={styles.input}
            placeholder="Digite sua senha..."
          />
        </View>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Entrar</Text>
        </Pressable>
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
    marginTop: -6,
  },
  logoText: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.white,
    marginBottom: 8,
  },
  slogan: {
    color: colors.white,
    fontSize: 32,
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
  backButton: {
    backgroundColor: "rgba(255,255,255,0.55)",
    alignSelf: "flex-start",
    padding: 8,
    borderRadius: 10,
    marginBottom: 15,
  },
});
