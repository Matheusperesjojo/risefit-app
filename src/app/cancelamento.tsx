import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function RevisarCancelamentoScreen() {
  const [agreeCancel, setAgreeCancel] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Topo */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.logoContainer}
          onPress={() => router.push('/')}
          activeOpacity={0.8}
        >
          <Text style={styles.logoRise}>Rise</Text>
          <Text style={styles.logoFit}>Fit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/areadoaluno')}
          accessibilityRole="button"
          accessibilityLabel="Abrir menu"
        >
          <Ionicons name="menu" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Voltar */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push('/assinatura')}
          accessibilityRole="button"
        >
          <Ionicons name="arrow-back" size={16} color="#7C3AED" />
          <Text style={styles.backText}>Minha conta</Text>
        </TouchableOpacity>

        {/* Título */}
        <Text style={styles.title}>Revisar solicitação de cancelamento</Text>
        <Text style={styles.subtitle}>
          Antes de continuar, consulte as condições da equipe.
        </Text>

        {/* Card: Plano a ser revisado */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Plano a ser revisado</Text>

          <Text style={styles.fieldLabel}>Tipo atual</Text>
          <Text style={styles.fieldValueBold}>Personalizado</Text>

          <Text style={styles.fieldLabel}>Valor/mensalidade</Text>
          <Text style={styles.fieldValueBold}>R$ 139,90/mês</Text>

          <Text style={styles.fieldLabel}>Situação atual</Text>
          <Text style={styles.fieldValueBold}>Ativo</Text>

          <Text style={styles.warningText}>
            A solicitação não representa o encerramento imediato da assinatura. A decisão final entre nós e eventuais condições precisam ser verificadas com a equipe.
          </Text>

          <Text style={styles.fieldLabel}>Data de encerramento</Text>
          <Text style={styles.fieldValueBold}>A confirmar</Text>

          <Text style={styles.fieldLabel}>Condições implicadas</Text>
          <Text style={styles.fieldValueBold}>A consultar</Text>

          <TouchableOpacity
            style={styles.linkButton}
            onPress={() => router.push('/alteraplano')}
            accessibilityRole="button"
          >
            <Text style={styles.linkButtonText}>Consultar condições do plano {'>'}</Text>
          </TouchableOpacity>
        </View>

        {/* Checkbox de confirmação */}
        <TouchableOpacity
          style={styles.checkboxContainer}
          onPress={() => setAgreeCancel(!agreeCancel)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: agreeCancel }}
        >
          <Ionicons
            name={agreeCancel ? 'checkbox' : 'square-outline'}
            size={20}
            color={agreeCancel ? '#7C3AED' : '#9CA3AF'}
          />
          <Text style={styles.checkboxLabel}>
            Entendo que estou solicitando a revisão do cancelamento, não o cancelamento imediato.
          </Text>
        </TouchableOpacity>

        {/* Botões */}
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/assinatura')}
          accessibilityRole="button"
        >
          <Text style={styles.primaryButtonText}>Manter meu plano</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, !agreeCancel && styles.secondaryButtonDisabled]}
          onPress={() => router.push('/cancelarprovado')}
          disabled={!agreeCancel}
          accessibilityRole="button"
          accessibilityState={{ disabled: !agreeCancel }}
        >
          <Text
            style={[
              styles.secondaryButtonText,
              !agreeCancel && styles.secondaryButtonTextDisabled,
            ]}
          >
            Confirmar solicitação
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Navigation Bar Inferior */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => router.push('/')} accessibilityRole="button" accessibilityLabel="Início">
          <Ionicons name="home-sharp" size={22} color="#7C3AED" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/equipamentos')} accessibilityRole="button" accessibilityLabel="Equipamentos">
          <MaterialCommunityIcons name="dumbbell" size={22} color="#8E8E93" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/areadoaluno')} accessibilityRole="button" accessibilityLabel="Resultados">
          <Ionicons name="stats-chart" size={22} color="#8E8E93" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/assinatura')} accessibilityRole="button" accessibilityLabel="Minha conta">
          <Ionicons name="person-outline" size={22} color="#8E8E93" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    backgroundColor: '#0F0F14',
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: { flexDirection: 'row', alignItems: 'center' },
  logoRise: { color: '#FFF', fontWeight: 'bold', fontSize: 18 },
  logoFit: { color: '#7C3AED', fontWeight: 'bold', fontSize: 18 },
  content: { padding: 20, paddingBottom: 40 },
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  backText: { color: '#7C3AED', marginLeft: 4, fontWeight: '600' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6B7280', marginBottom: 20 },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 16 },
  fieldLabel: { fontSize: 12, color: '#6B7280', marginTop: 10 },
  fieldValueBold: { fontSize: 14, fontWeight: 'bold', color: '#111827', marginTop: 2 },
  warningText: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 18,
    marginVertical: 14,
    padding: 12,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  linkButton: { marginTop: 14 },
  linkButtonText: { color: '#7C3AED', fontWeight: '600', fontSize: 13 },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  checkboxLabel: { fontSize: 12, color: '#4B5563', marginLeft: 8, flex: 1 },
  primaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
  secondaryButton: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  secondaryButtonDisabled: {
    backgroundColor: '#F3F4F6',
  },
  secondaryButtonText: { color: '#374151', fontWeight: 'bold', fontSize: 15 },
  secondaryButtonTextDisabled: { color: '#9CA3AF' },
  bottomNav: {
    backgroundColor: '#0F0F14',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
  },
});