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

export default function AcesseSuaContaScreen() {
  const [identificador, setIdentificador] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [lembrarAcesso, setLembrarAcesso] = useState(false);

  const handleEntrar = () => {
    if (!identificador.trim() || !senha.trim()) {
      Alert.alert('Atenção', 'Preencha seu e-mail ou CPF e sua senha para entrar.');
      return;
    }
    router.replace('/areadoaluno');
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

            <Text style={styles.title}>Acesse sua conta</Text>
            <Text style={styles.subtitle}>
              Entre para acompanhar seus treinos e seu plano.
            </Text>

            {/* Campo E-mail ou CPF */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>E-mail ou CPF</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite seu e-mail ou CPF"
                placeholderTextColor="#9CA3AF"
                value={identificador}
                onChangeText={setIdentificador}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            {/* Campo Senha */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Senha</Text>
              <View style={styles.passwordWrapper}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Digite sua senha"
                  placeholderTextColor="#9CA3AF"
                  value={senha}
                  onChangeText={setSenha}
                  secureTextEntry={!mostrarSenha}
                  autoCapitalize="none"
                />
                <TouchableOpacity
                  onPress={() => setMostrarSenha((prev) => !prev)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.showPasswordText}>
                    {mostrarSenha ? 'Ocultar' : 'Mostrar'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Lembrar acesso */}
            <TouchableOpacity
              style={styles.rememberRow}
              onPress={() => setLembrarAcesso((prev) => !prev)}
              activeOpacity={0.8}
            >
              <View style={[styles.checkbox, lembrarAcesso && styles.checkboxChecked]}>
                {lembrarAcesso && (
                  <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                )}
              </View>
              <Text style={styles.rememberText}>Lembrar acesso</Text>
            </TouchableOpacity>

            {/* Rota para Esqueceu sua senha */}
            <TouchableOpacity
              style={styles.forgotButton}
              onPress={() => router.push('/esqueceusenha')}
              activeOpacity={0.7}
            >
              <Text style={styles.linkPurple}>Esqueci minha senha</Text>
            </TouchableOpacity>

            {/* Botão principal Entrar */}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleEntrar}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryButtonText}>Entrar</Text>
            </TouchableOpacity>

            {/* Rodapé do formulário */}
            <View style={styles.signupBox}>
              <Text style={styles.signupPrompt}>Ainda não tem uma conta?</Text>
              <TouchableOpacity
                onPress={() => router.push('/assinatura')}
                activeOpacity={0.7}
              >
                <Text style={styles.linkPurple}>Cadastrar-se na RiseFit →</Text>
              </TouchableOpacity>
            </View>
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
    marginBottom: 8,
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
  passwordWrapper: {
    height: 48,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  passwordInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
    paddingRight: 10,
  },
  showPasswordText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7C3AED',
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 14,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: '#7C3AED',
    borderColor: '#7C3AED',
  },
  rememberText: {
    fontSize: 13,
    color: '#4B5563',
  },
  forgotButton: {
    alignSelf: 'flex-start',
    marginBottom: 18,
  },
  linkPurple: {
    fontSize: 13,
    fontWeight: '600',
    color: '#7C3AED',
  },
  primaryButton: {
    height: 48,
    backgroundColor: '#7C3AED',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  signupBox: {
    alignItems: 'center',
    gap: 4,
  },
  signupPrompt: {
    fontSize: 13,
    color: '#4B5563',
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