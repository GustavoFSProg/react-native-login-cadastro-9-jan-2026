import colors from "@/constants/Colors";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { router } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { supabase } from "../../../lib/supabase";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignUp() {
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    if (error) {
      console.log("Deu Erro", error.message);

      setLoading(false);
      return;
    }

    setLoading(false);

    router.replace("/");
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={styles.containerKeyBoard}
        behavior={Platform.OS === "ios" ? "padding" : "height"} // ou "padding" para Android também
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0} // Ajuste conforme necessário
      >
        <ScrollView style={{ flex: 1 }}>
          <View style={styles.container}>
            <View style={styles.header}>
              <Pressable
                onPress={() => router.back()}
                style={styles.backButton}
              >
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
                <TextInput
                  style={styles.input}
                  placeholder="Nome Completo..."
                  value={name}
                  onChangeText={setName}
                />
              </View>
              <View>
                <Text style={styles.label}>Email:</Text>
                <TextInput
                  value={email}
                  style={styles.input}
                  placeholder="Digite seu email..."
                  onChangeText={setEmail}
                />
              </View>
              <View>
                <Text style={styles.label}>Senha:</Text>
                <TextInput
                  value={password}
                  secureTextEntry
                  style={styles.input}
                  placeholder="Digite sua senha..."
                  onChangeText={setPassword}
                />
              </View>
              <Pressable onPress={handleSignUp} style={styles.button}>
                <Text style={styles.buttonText}>Entrar</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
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
  containerKeyBoard: {
    flex: 1,
    paddingTop: 34,
    backgroundColor: "none",
  },
});
