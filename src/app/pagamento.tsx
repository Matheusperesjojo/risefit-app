import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function PagamentoProcessamentoScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Topo */}
      <View style={styles.header}>
        <Image source={{ uri: '' }} style={styles.logoImage} resizeMode="contain" />
        <Ionicons name="menu" size={24} color="#FFF" />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Voltar */}
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={16} color="#7C3AED" />
          <Text style={styles.backText}>Assinatura</Text>
        </TouchableOpacity>

        {/* Ícone de Relógio */}
        <View style={styles.iconWrapper}>
          <View style={styles.clockCircle}>
            <Ionicons name="time-outline" size={30} color="#7C3AED" />
          </View>
        </View>

        {/* Título Centralizado */}
        <Text style={styles.centerTitle}>Pagamento em processamento</Text>
        <Text style={styles.centerSubtitle}>
          A aprovação ainda está pendente. Seu plano não está ativo enquanto aguardamos a confirmação.
        </Text>

        {/* Card: Resumo do plano */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resumo do plano</Text>

          <Text style={styles.label}>Plano</Text>
          <Text style={styles.valueBold}>Personalizado</Text>

          <Text style={styles.label}>Mensalidade</Text>
          <Text style={styles.valueBold}>R$ 139,90/mês</Text>

          <Text style={styles.label}>Situação</Text>
          <Text style={styles.valueBold}>Aguardando aprovação</Text>

          <View style={styles.divider} />

          <Text style={styles.planDesc}>
            Acompanhamento mensal com suporte completo para seu treino.
          </Text>

          <Text style={styles.label}>Próxima cobrança</Text>
          <Text style={styles.valueBold}>A confirmar</Text>
        </View>

        {/* Aviso */}
        <Text style={styles.warningNote}>
          Evite uma nova tentativa enquanto o pagamento estiver em análise. Consulte a situação antes de continuar.
        </Text>

        {/* Botões */}
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Consultar situação</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Voltar para minha conta</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Nav */}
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
  logoImage: { width: 90, height: 28 },
  content: { padding: 20, paddingBottom: 40 },
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  backText: { color: '#7C3AED', marginLeft: 4, fontWeight: '600' },
  iconWrapper: { alignItems: 'center', marginBottom: 12 },
  clockCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F3FF',
  },
  centerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  centerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 22,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#111827', marginBottom: 14 },
  label: { fontSize: 12, color: '#6B7280', marginTop: 10 },
  valueBold: { fontSize: 14, fontWeight: 'bold', color: '#111827', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 14 },
  planDesc: { fontSize: 13, color: '#6B7280', lineHeight: 18, marginBottom: 6 },
  warningNote: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 17,
    marginBottom: 18,
  },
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