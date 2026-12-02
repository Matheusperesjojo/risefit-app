import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

export default function App() {
  const [email, setEmail] = React.useState("");

  function handleSubmit() {
    if (!email.trim()) {
      alert("Digite seu e-mail.");
      return;
    }

    alert("Instruções de recuperação enviadas!");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
      />

      <View style={styles.container}>

        {/* CABEÇALHO */}
        <View style={styles.header}>

          {/* LOGO SUPERIOR */}
          <Image
            source={{ uri: "" }}
            style={styles.headerLogo}
            resizeMode="contain"
          />

          <TouchableOpacity style={styles.menuButton}>
            <Ionicons
              name="menu"
              size={25}
              color="#FFFFFF"
            />
          </TouchableOpacity>

        </View>

        {/* CONTEÚDO */}
        <KeyboardAvoidingView
          style={styles.content}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >

          {/* LOGO CENTRAL */}
          <View style={styles.logoContainer}>
            <Image
              source={{ uri: "" }}
              style={styles.mainLogo}
              resizeMode="contain"
            />
          </View>

          {/* TÍTULO */}
          <Text style={styles.title}>
            Esqueceu sua senha?
          </Text>

          {/* DESCRIÇÃO */}
          <Text style={styles.description}>
            Informe o e-mail usado no cadastro.
            {"\n"}
            Enviaremos as instruções para você criar
            {"\n"}
            uma nova senha.
          </Text>

          {/* FORMULÁRIO */}
          <View style={styles.form}>

            <Text style={styles.label}>
              E-mail cadastrado
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Digite seu e-mail"
              placeholderTextColor="#737D8D"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />

            {/* BOTÃO ENVIAR */}
            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              activeOpacity={0.8}
            >
              <Text style={styles.submitButtonText}>
                Enviar instruções
              </Text>
            </TouchableOpacity>

          </View>

          {/* VOLTAR AO LOGIN */}
          <TouchableOpacity style={styles.backButton}>
            <Text style={styles.backButtonText}>
              Voltar para o login
            </Text>
          </TouchableOpacity>

        </KeyboardAvoidingView>

        {/* MENU INFERIOR */}
        <View style={styles.bottomNavigation}>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons
              name="home"
              size={22}
              color="#8038F4"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <FontAwesome5
              name="dumbbell"
              size={19}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons
              name="stats-chart-outline"
              size={20}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Ionicons
              name="person-outline"
              size={21}
              color="#FFFFFF"
            />
          </TouchableOpacity>

        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: "#1B1B1B",
  },

  container: {
    flex: 1,
    marginHorizontal: 26,
    marginTop: 8,
    backgroundColor: "#F1F1F1",
  },

  // CABEÇALHO

  header: {
    height: 36,
    backgroundColor: "#090A10",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 13,
  },

  headerLogo: {
    width: 75,
    height: 28,
  },

  menuButton: {
    justifyContent: "center",
    alignItems: "center",
  },

  // CONTEÚDO

  content: {
    flex: 1,
    backgroundColor: "#F1F1F1",
    paddingHorizontal: 39,
    paddingTop: 48,
  },

  logoContainer: {
    width: "100%",
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },

  mainLogo: {
    width: 145,
    height: 48,
  },

  // TÍTULO

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#101116",
    textAlign: "center",
    marginBottom: 24,
  },

  description: {
    fontSize: 16,
    lineHeight: 23,
    color: "#747D8D",
    marginBottom: 26,
  },

  // FORMULÁRIO

  form: {
    width: "100%",
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#101116",
    marginBottom: 10,
  },

  input: {
    width: "100%",
    height: 53,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D6DF",
    borderRadius: 9,
    paddingHorizontal: 13,
    fontSize: 16,
    color: "#101116",
    marginBottom: 20,
  },

  // BOTÃO

  submitButton: {
    width: "100%",
    height: 49,
    backgroundColor: "#8038ED",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  // VOLTAR

  backButton: {
    alignSelf: "flex-start",
    marginTop: 23,
  },

  backButtonText: {
    color: "#8038ED",
    fontSize: 15,
  },

  // MENU INFERIOR

  bottomNavigation: {
    height: 41,
    backgroundColor: "#090A10",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 12,
  },

  navItem: {
    width: 35,
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

});
