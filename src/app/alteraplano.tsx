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

export default function AlterarPlanoScreen() {
  const [selectedPlan, setSelectedPlan] = useState('Premium');
  const [agree, setAgree] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Topo */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoRise}>Rise</Text>
          <Text style={styles.logoFit}>Fit</Text>
        </View>
        <Ionicons name="menu" size={24} color="#FFF" />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Voltar */}
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={16} color="#7C3AED" />
          <Text style={styles.backText}>Minha conta</Text>
        </TouchableOpacity>

        {/* Título */}
        <Text style={styles.title}>Alterar meu plano</Text>
        <Text style={styles.subtitle}>
          Compare as opções e revise suas escolhas antes de solicitar a mudança.
        </Text>

        {/* Plano Essencial */}
        <View style={styles.card}>
          <Text style={styles.planName}>Essencial</Text>
          <Text style={styles.planPrice}>R$ 99,90/mês</Text>
          <Text style={styles.planDesc}>
            Orientação básica e acesso ao treino do dia.
          </Text>
          <Text style={styles.linkText}>Consulte os benefícios e as condições de simulação do plano.</Text>
          <TouchableOpacity
            style={styles.outlineButton}
            onPress={() => setSelectedPlan('Essencial')}
          >
            <Text style={styles.outlineButtonText}>Selecionar Essencial</Text>
          </TouchableOpacity>
        </View>

        {/* Plano Personalizado */}
        <View style={styles.card}>
          <Text style={styles.planName}>Personalizado</Text>
          <Text style={styles.planPrice}>R$ 139,90/mês</Text>
          <Text style={styles.planDesc}>
            Acompanhamento mensal com suporte completo para seu treino.
          </Text>
          <Text style={styles.linkText}>Consulte os benefícios e as condições de simulação do plano.</Text>
          <TouchableOpacity style={[styles.outlineButton, { opacity: 0.6 }]} disabled>
            <Text style={styles.outlineButtonText}>Plano atual</Text>
          </TouchableOpacity>
        </View>

        {/* Plano Premium (Selecionado) */}
        <View style={[styles.card, styles.selectedCard]}>
          <Text style={styles.planName}>Premium</Text>
          <Text style={styles.planPrice}>R$ 159,90/mês</Text>
          <Text style={styles.planDesc}>
            Mais acesso profissional e benefícios para acompanhamento continuo.
          </Text>
          <Text style={styles.linkText}>Consulte os benefícios e as condições de simulação do plano.</Text>
          <TouchableOpacity style={styles.filledSelectedButton}>
            <Text style={styles.filledSelectedButtonText}>Premium selecionado</Text>
          </TouchableOpacity>
        </View>

        {/* Card: Revisão da mudança */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Revisão da mudança</Text>
          
          <Text style={styles.labelSection}>Seu plano atual</Text>
          <Text style={styles.itemTitle}>Personalizado</Text>
          <Text style={styles.itemValue}>R$ 139,90/mês</Text>

          <View style={styles.divider} />

          <Text style={styles.labelSection}>Novo plano selecionado</Text>
          <Text style={styles.itemTitle}>Premium</Text>
          <Text style={styles.itemValue}>R$ 159,90/mês</Text>

          <View style={styles.divider} />

          <Text style={styles.labelSection}>Data da mudança</Text>
          <Text style={styles.boldDetail}>A confirmar</Text>

          <Text style={[styles.labelSection, { marginTop: 10 }]}>Taxa de mudança</Text>
          <Text style={styles.boldDetail}>A consultar</Text>

          <Text style={styles.helperTextCard}>
            Consulte as condições sobre alteração de valor. Este pagamento será processado no cartão ou na sua nova cobrança.
          </Text>

          {/* Checkbox */}
          <TouchableOpacity 
            style={styles.checkboxContainer} 
            onPress={() => setAgree(!agree)}
          >
            <Ionicons 
              name={agree ? "checkbox" : "square-outline"} 
              size={20} 
              color={agree ? "#7C3AED" : "#9CA3AF"} 
            />
            <Text style={styles.checkboxLabel}>
              Já compreendi e desejo realizar a alteração com a equipe
            </Text>
          </TouchableOpacity>
        </View>

        {/* Botões */}
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Solicitar alteração de plano</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Manter plano atual</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Navigation Bar Inferior */}
      <View style={styles.bottomNav}>
        <Ionicons name="home-sharp" size={22} color="#7C3AED" />
        <MaterialCommunityIcons name="dumbbell" size={22} color="#8E8E93" />
        <Ionicons name="stats-chart" size={22} color="#8E8E93" />
        <Ionicons name="person-outline" size={22} color="#8E8E93" />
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
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  selectedCard: {
    borderColor: '#7C3AED',
    borderWidth: 1.5,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 16 },
  planName: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
  planPrice: { fontSize: 18, fontWeight: 'bold', color: '#7C3AED', marginVertical: 4 },
  planDesc: { fontSize: 13, color: '#4B5563', marginBottom: 10 },
  linkText: { fontSize: 11, color: '#9CA3AF', marginBottom: 14 },
  outlineButton: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  outlineButtonText: { color: '#374151', fontWeight: '600', fontSize: 13 },
  filledSelectedButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  filledSelectedButtonText: { color: '#FFF', fontWeight: '600', fontSize: 13 },
  labelSection: { fontSize: 12, color: '#6B7280' },
  itemTitle: { fontSize: 14, fontWeight: 'bold', color: '#111827' },
  itemValue: { fontSize: 14, color: '#7C3AED', fontWeight: '600' },
  boldDetail: { fontSize: 14, fontWeight: 'bold', color: '#111827', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 10 },
  helperTextCard: { fontSize: 11, color: '#9CA3AF', marginTop: 12, lineHeight: 15 },
  checkboxContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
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
  secondaryButtonText: { color: '#374151', fontWeight: 'bold', fontSize: 15 },
  bottomNav: {
    backgroundColor: '#0F0F14',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
  },
});