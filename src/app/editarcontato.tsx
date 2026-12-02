import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function EditarDadosScreen() {
  const [nome, setNome] = useState('Ana Beatriz Silva');
  const [cpf, setCpf] = useState('***.***.***-**');
  const [email, setEmail] = useState('ana.silva@example.com');
  const [celular, setCelular] = useState('(11) 9****-****');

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

        {/* Título Principal */}
        <Text style={styles.title}>Editar dados e contato</Text>
        <Text style={styles.subtitle}>
          Mantenha suas informações de cadastro atualizadas.
        </Text>

        {/* Card 1: Dados Pessoais */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Dados pessoais</Text>

          <Text style={styles.label}>Nome completo</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>CPF</Text>
          <TextInput
            style={styles.input}
            value={cpf}
            onChangeText={setCpf}
          />
          <Text style={styles.helperText}>
            Para corrigir o CPF, solicite orientação pelo formulário de contato.
          </Text>
        </View>

        {/* Card 2: Informações de Contato */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Informações de contato</Text>

          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <Text style={styles.label}>DDD + Celular</Text>
          <TextInput
            style={styles.input}
            value={celular}
            onChangeText={setCelular}
            keyboardType="phone-pad"
          />
          <Text style={styles.helperText}>
            Essas informações são usadas nas comunicações sobre sua conta e seu plano.
          </Text>
        </View>

        {/* Botões */}
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Salvar alterações</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Cancelar</Text>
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
    borderColor: '#F3F4F6',
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    marginBottom: 12,
  },
  helperText: { fontSize: 12, color: '#9CA3AF', lineHeight: 16 },
  primaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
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