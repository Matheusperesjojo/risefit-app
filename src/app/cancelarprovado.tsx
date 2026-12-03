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
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function CancelamentoRegistradoScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Topo */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/')} activeOpacity={0.8}>
          <Image source={{ uri: '' }} style={styles.logoImage} resizeMode="contain" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/ajuda')} activeOpacity={0.7}>
          <Ionicons name="menu" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Voltar */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => (router.canGoBack() ? router.back() : router.push('/assinatura'))}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={16} color="#7C3AED" />
          <Text style={styles.backText}>Minha conta</Text>
        </TouchableOpacity>

        {/* Ícone de Check */}
        <View style={styles.iconWrapper}>
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={32} color="#7C3AED" />
          </View>
        </View>

        {/* Título Centralizado */}
        <Text style={styles.centerTitle}>Solicitação de cancelamento registrada</Text>
        <Text style={styles.centerSubtitle}>
          Sua solicitação foi apresentada neste exemplo. Ela não confirma o encerramento imediato do plano.
        </Text>

        {/* Card: Resumo da solicitação */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resumo da solicitação</Text>

          <Text style={styles.label}>Plano</Text>
          <Text style={styles.valueBold}>Personalizado</Text>

          <Text style={styles.label}>Situação</Text>
          <Text style={styles.valueBold}>Aguardando análise</Text>

          <Text style={styles.label}>Encerramento</Text>
          <Text style={styles.valueBold}>A confirmar</Text>

          <Text style={styles.helperText}>
            Consulte a equipe para verificar as condições e andamento. A confirmação da solicitação não altera automaticamente o acesso ou a cobrança.
          </Text>
        </View>

        {/* Botões */}
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/assinatura')}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>Voltar para minha conta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkAction}
          onPress={() => router.push('/ajuda')}
          activeOpacity={0.7}
        >
          <Text style={styles.linkActionText}>Falar com a equipe de atendimento {'>'}</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => router.push('/')} activeOpacity={0.7}>
          <Ionicons name="home-sharp" size={22} color="#7C3AED" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/equipamentos')} activeOpacity={0.7}>
          <MaterialCommunityIcons name="dumbbell" size={22} color="#8E8E93" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/areadoaluno')} activeOpacity={0.7}>
          <Ionicons name="stats-chart" size={22} color="#8E8E93" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/assinatura')} activeOpacity={0.7}>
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
  logoImage: { width: 90, height: 28 },
  content: { padding: 20, paddingBottom: 40 },
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  backText: { color: '#7C3AED', marginLeft: 4, fontWeight: '600' },
  iconWrapper: { alignItems: 'center', marginBottom: 12 },
  checkCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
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
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#111827', marginBottom: 14 },
  label: { fontSize: 12, color: '#6B7280', marginTop: 10 },
  valueBold: { fontSize: 14, fontWeight: 'bold', color: '#111827', marginTop: 2 },
  helperText: { fontSize: 12, color: '#6B7280', lineHeight: 17, marginTop: 14 },
  primaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  primaryButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 15 },
  linkAction: { alignItems: 'center', paddingVertical: 6 },
  linkActionText: { color: '#7C3AED', fontWeight: '600', fontSize: 13 },
  bottomNav: {
    backgroundColor: '#0F0F14',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
  },
});