import React, { useState } from "react";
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
  Modal,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

export default function App() {
  const [email, setEmail] = React.useState("");
  const [menuAberto, setMenuAberto] = useState(false);

  const irPara = (rota: string) => {
    setMenuAberto(false);
    router.push(rota as any);
  };

  function handleSubmit() {
    if (!email.trim()) {
      alert("Digite seu e-mail.");
      return;
    }

    alert("Instruções de recuperação enviadas!");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        {/* CABEÇALHO */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.push("/" as any)} activeOpacity={0.8}>
            <Image
              source={require("../../assets/risetoper.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => setMenuAberto(true)}
            activeOpacity={0.7}
          >
            <Ionicons
              name="menu"
              size={25}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView
          style={styles.content}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.logoContainer}>
            <Image
              source={require("../../assets/risetoper.png")}
              style={styles.mainLogo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.title}>
            Esqueceu sua senha?
          </Text>

          <Text style={styles.description}>
            Informe o e-mail usado no cadastro.
            {"\n"}
            Enviaremos as instruções para você criar
            {"\n"}
            uma nova senha.
          </Text>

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

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace("/" as any);
              }
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.backButtonText}>
              Voltar para o login
            </Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>

        {/* MENU INFERIOR */}
        <View style={styles.bottomNavigation}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/areadoaluno" as any)}
            activeOpacity={0.7}
          >
            <Ionicons name="home" size={22} color="#8038F4" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/equipamentos" as any)}
            activeOpacity={0.7}
          >
            <FontAwesome5 name="dumbbell" size={19} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/explore" as any)}
            activeOpacity={0.7}
          >
            <Ionicons name="stats-chart-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push("/editarcontato" as any)}
            activeOpacity={0.7}
          >
            <Ionicons name="person-outline" size={21} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Barra lateral abrindo pela direita */}
      <Modal
        visible={menuAberto}
        animationType="fade"
        transparent
        onRequestClose={() => setMenuAberto(false)}
      >
        <View style={styles.drawerOverlay}>
          <TouchableOpacity
            style={styles.drawerBackdrop}
            activeOpacity={1}
            onPress={() => setMenuAberto(false)}
          />

          <SafeAreaView style={styles.drawerPanel}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.drawerSection}>
                <Text style={styles.drawerSectionTitle}>Explorar</Text>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/equipamentos')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Mais vendidos</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/equipamentos')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Novidades na RiseFit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/equipamentos')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Produtos em Alta</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.drawerDivider} />

              <View style={styles.drawerSection}>
                <Text style={styles.drawerSectionTitle}>Categorias</Text>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/equipamentos')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Roupas</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/equipamentos')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Suplementos</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/equipamentos')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Acessórios</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/equipamentos')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Calçados</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/equipamentos')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Bolsas e mochilas</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.drawerDivider} />

              <View style={styles.drawerSection}>
                <Text style={styles.drawerSectionTitle}>Configurações</Text>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/acessesuaconta')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Faça seu login</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/ajuda')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Contato</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.drawerLink}
                  onPress={() => irPara('/assinatura')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.drawerLinkText}>Minha conta</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </SafeAreaView>
        </View>
      </Modal>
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
  header: {
    height: 36,
    backgroundColor: "#090A10",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 13,
  },
  headerLogo: {
    width: 110,
    height: 26,
  },
  menuButton: {
    justifyContent: "center",
    alignItems: "center",
  },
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
  backButton: {
    alignSelf: "flex-start",
    marginTop: 23,
  },
  backButtonText: {
    color: "#8038ED",
    fontSize: 15,
  },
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
  drawerOverlay: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0, 0, 0, 0.35)",
  },
  drawerBackdrop: {
    flex: 1,
  },
  drawerPanel: {
    width: 265,
    backgroundColor: "#FFFFFF",
    height: "100%",
    borderLeftWidth: 1,
    borderLeftColor: "#E5E7EB",
  },
  drawerSection: {
    paddingHorizontal: 22,
    paddingVertical: 18,
  },
  drawerSectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 14,
  },
  drawerLink: {
    paddingVertical: 9,
  },
  drawerLinkText: {
    fontSize: 15,
    fontWeight: "400",
    color: "#374151",
  },
  drawerDivider: {
    height: 1,
    backgroundColor: "#D1D5DB",
    width: "100%",
  },
});