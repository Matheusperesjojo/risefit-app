import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

function RiseFitLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const isSm = size === 'sm';
  return (
    <View style={styles.logoRow}>
      <View style={[styles.logoIconBox, isSm && styles.logoIconBoxSm]}>
        <Text style={[styles.logoIconText, isSm && styles.logoIconTextSm]}>R</Text>
      </View>
      <Text style={[styles.logoRise, isSm && styles.logoTextSm]}>Rise</Text>
      <Text style={[styles.logoFit, isSm && styles.logoTextSm]}>Fit</Text>
    </View>
  );
}

export default function EsqueceuSuaSenhaScreen() {
  const [email, setEmail] = useState('');

  const handleEnviarInstrucoes = () => {
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('E-mail inválido', 'Digite um e-mail cadastrado válido para continuar.');
      return;
    }
    router.push({
      pathname: '/novasenha',
      params: { email: email.trim() },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Barra superior */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.push('/')} activeOpacity={0.8}>
          <RiseFitLogo size="sm" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/ajuda')}
          style={styles.menuButton}
          activeOpacity={0.7}
        >
          <Ionicons name="menu" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formContainer}>
            <View style={styles.brandHeader}>
              <RiseFitLogo size="md" />
            </View>

            <Text style={styles.title}>Esqueceu sua senha?</Text>
            <Text style={styles.subtitle}>
              Informe o e-mail usado no cadastro. Enviaremos as instruções para você criar uma nova senha.
            </Text>

            {/* Campo E-mail cadastrado */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>E-mail cadastrado</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite seu e-mail"
                placeholderTextColor="#9CA3AF"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            {/* Botão Enviar instruções -> /novasenha */}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleEnviarInstrucoes}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>Enviar instruções</Text>
            </TouchableOpacity>

            {/* Link Voltar para o login */}
            <TouchableOpacity
              style={styles.backToLoginButton}
              onPress={() => {
                if (router.canGoBack()) {
                  router.back();
                } else {
                  router.replace('/');
                }
              }}
              activeOpacity={0.7}
            >
              <Text style={styles.linkPurple}>Voltar para o login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Barra inferior */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => router.push('/')}
          activeOpacity={0.7}
        >
          <Ionicons name="home" size={22} color="#7C3AED" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => router.push('/equipamentos')}
          activeOpacity={0.7}
        >
          <Ionicons name="barbell-outline" size={22} color="#E5E7EB" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => router.push('/explore')}
          activeOpacity={0.7}
        >
          <Ionicons name="stats-chart-outline" size={22} color="#E5E7EB" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomTab}
          onPress={() => router.push('/areadoaluno')}
          activeOpacity={0.7}
        >
          <Ionicons name="person-outline" size={22} color="#E5E7EB" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  flex: {
    flex: 1,
  },
  topBar: {
    height: 52,
    backgroundColor: '#111113',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuButton: {
    padding: 4,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  brandHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIconBox: {
    width: 34,
    height: 30,
    borderRadius: 8,
    backgroundColor: '#6D28D9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  logoIconBoxSm: {
    width: 24,
    height: 22,
    borderRadius: 6,
    marginRight: 5,
  },
  logoIconText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 18,
    fontStyle: 'italic',
  },
  logoIconTextSm: {
    fontSize: 13,
  },
  logoRise: {
    color: '#6D28D9',
    fontWeight: '900',
    fontSize: 28,
    fontStyle: 'italic',
    letterSpacing: -0.5,
  },
  logoFit: {
    color: '#111827',
    fontWeight: '900',
    fontSize: 28,
    fontStyle: 'italic',
    letterSpacing: -0.5,
  },
  logoTextSm: {
    fontSize: 17,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  input: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#111827',
  },
  primaryButton: {
    height: 48,
    backgroundColor: '#7C3AED',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  backToLoginButton: {
    alignSelf: 'flex-start',
  },
  linkPurple: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7C3AED',
  },
  bottomBar: {
    height: 54,
    backgroundColor: '#111113',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  bottomTab: {
    padding: 8,
  },
});