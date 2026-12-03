import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function AjudaContatoScreen() {
  const [nomeTrabalhe, setNomeTrabalhe] = useState('');
  const [emailTrabalhe, setEmailTrabalhe] = useState('');
  const [msgTrabalhe, setMsgTrabalhe] = useState('');

  const [nomeContato, setNomeContato] = useState('');
  const [emailContato, setEmailContato] = useState('');
  const [msgContato, setMsgContato] = useState('');

  const faqs = [
    {
      pergunta: 'Como faço para alterar meu plano?',
      rota: '/alteraplano' as const,
    },
    {
      pergunta: 'Como funciona a revisão do dia?',
      rota: '/areadoaluno' as const,
    },
    {
      pergunta: 'Posso cancelar meu plano?',
      rota: '/cancelamento' as const,
    },
    {
      pergunta: 'Como acompanho meus pagamentos?',
      rota: '/assinatura' as const,
    },
  ];

  const handleEnviarCandidatura = () => {
    if (!nomeTrabalhe.trim() || !emailTrabalhe.trim()) {
      Alert.alert('Atenção', 'Preencha seu nome e e-mail para enviar a candidatura.');
      return;
    }
    Alert.alert('Candidatura enviada', 'Recebemos seus dados para análise da equipe.');
    setNomeTrabalhe('');
    setEmailTrabalhe('');
    setMsgTrabalhe('');
  };

  const handleEnviarMensagem = () => {
    if (!nomeContato.trim() || !emailContato.trim() || !msgContato.trim()) {
      Alert.alert('Atenção', 'Preencha nome, e-mail e mensagem antes de enviar.');
      return;
    }
    Alert.alert('Mensagem enviada', 'Nossa equipe responderá em até 24h úteis.');
    setNomeContato('');
    setEmailContato('');
    setMsgContato('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Topo */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/')} activeOpacity={0.8}>
          <Image source={{ uri: '' }} style={styles.logoImage} resizeMode="contain" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/assinatura')} activeOpacity={0.7}>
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

        {/* Título */}
        <Text style={styles.title}>Como podemos ajudar hoje?</Text>

        {/* Card 1: Trabalhe conosco */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Trabalhe conosco</Text>
          <Text style={styles.cardDesc}>
            Se você deseja se candidatar a uma vaga, informe seus dados e o cargo de seu interesse.
          </Text>

          <Text style={styles.label}>Nome completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Seu nome"
            value={nomeTrabalhe}
            onChangeText={setNomeTrabalhe}
          />

          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="seu@email.com"
            value={emailTrabalhe}
            onChangeText={setEmailTrabalhe}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Área de interesse</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() =>
              Alert.alert('Área de interesse', 'Suporte, Atendimento ou Operação RiseFit.')
            }
            activeOpacity={0.7}
          >
            <Text style={styles.placeholderText}>Selecione uma área</Text>
            <Ionicons name="chevron-down" size={18} color="#6B7280" />
          </TouchableOpacity>

          <Text style={styles.label}>Mensagem</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Fale sobre sua experiência ou cargo de interesse"
            value={msgTrabalhe}
            onChangeText={setMsgTrabalhe}
            multiline
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleEnviarCandidatura}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Enviar candidatura</Text>
          </TouchableOpacity>

          <Text style={styles.noteText}>
            Acompanhe o status da sua candidatura diretamente com nossa equipe após o envio.
          </Text>
        </View>

        {/* Card 2: Contato */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Contato</Text>
          <Text style={styles.cardDesc}>
            Envie uma mensagem para a equipe responsável por solicitações e dúvidas da conta.
          </Text>

          <Text style={styles.label}>Nome completo</Text>
          <TextInput
            style={styles.input}
            placeholder="Seu nome"
            value={nomeContato}
            onChangeText={setNomeContato}
          />

          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="seu@email.com"
            value={emailContato}
            onChangeText={setEmailContato}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Assunto</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() =>
              Alert.alert('Assunto', 'Dúvida sobre assinatura, pagamento, treino ou conta.')
            }
            activeOpacity={0.7}
          >
            <Text style={styles.placeholderText}>Selecione um assunto</Text>
            <Ionicons name="chevron-down" size={18} color="#6B7280" />
          </TouchableOpacity>

          <Text style={styles.label}>Mensagem</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Descreva sua dúvida ou solicitação"
            value={msgContato}
            onChangeText={setMsgContato}
            multiline
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleEnviarMensagem}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Enviar mensagem</Text>
          </TouchableOpacity>

          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Informações de atendimento</Text>
            <Text style={styles.infoText}>Atendimento das 8h às 18h (segunda a sexta).</Text>
            <Text style={styles.infoText}>Tempo médio de retorno: até 24h úteis.</Text>
          </View>
        </View>

        {/* Card 3: Central de ajuda */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Central de ajuda</Text>
          <Text style={styles.cardDesc}>
            Encontre respostas rápidas sobre os principais recursos da sua conta RiseFit.
          </Text>

          <TouchableOpacity
            style={styles.helpItem}
            onPress={() => router.push('/alteraplano')}
            activeOpacity={0.7}
          >
            <View style={styles.iconBadge}>
              <Ionicons name="card-outline" size={18} color="#FFF" />
            </View>
            <View style={styles.helpTextGroup}>
              <Text style={styles.helpTitle}>Planos e assinaturas</Text>
              <Text style={styles.helpDesc}>Detalhes sobre planos, renovação, upgrades e benefícios.</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.helpItem}
            onPress={() => router.push('/assinatura')}
            activeOpacity={0.7}
          >
            <View style={styles.iconBadge}>
              <Ionicons name="wallet-outline" size={18} color="#FFF" />
            </View>
            <View style={styles.helpTextGroup}>
              <Text style={styles.helpTitle}>Pagamentos e cobranças</Text>
              <Text style={styles.helpDesc}>Dúvidas sobre cobranças, métodos de pagamento e recibos.</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.helpItem}
            onPress={() => router.push('/assinatura')}
            activeOpacity={0.7}
          >
            <View style={styles.iconBadge}>
              <Ionicons name="shield-checkmark-outline" size={18} color="#FFF" />
            </View>
            <View style={styles.helpTextGroup}>
              <Text style={styles.helpTitle}>Privacidade e dados</Text>
              <Text style={styles.helpDesc}>Saiba como tratamos os seus dados pessoais e de saúde.</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.helpItem}
            onPress={() => router.push('/areadoaluno')}
            activeOpacity={0.7}
          >
            <View style={styles.iconBadge}>
              <MaterialCommunityIcons name="dumbbell" size={18} color="#FFF" />
            </View>
            <View style={styles.helpTextGroup}>
              <Text style={styles.helpTitle}>Treinos físicos e progresso</Text>
              <Text style={styles.helpDesc}>Veja como acompanhar treinos, metas e evolução no app.</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Card 4: Perguntas frequentes */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Perguntas frequentes</Text>
          <Text style={styles.cardDesc}>
            Respostas diretas para dúvidas comuns sobre conta, planos e suporte.
          </Text>

          {faqs.map((item, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.faqRow}
              onPress={() => router.push(item.rota)}
              activeOpacity={0.7}
            >
              <Text style={styles.faqText}>{item.pergunta}</Text>
              <Ionicons name="chevron-down" size={18} color="#6B7280" />
            </TouchableOpacity>
          ))}
        </View>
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
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backText: { color: '#7C3AED', marginLeft: 4, fontWeight: '600' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#111827', marginBottom: 18 },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#111827', marginBottom: 6 },
  cardDesc: { fontSize: 12, color: '#6B7280', lineHeight: 17, marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: '#111827',
    marginBottom: 12,
  },
  textArea: { height: 84, textAlignVertical: 'top' },
  selectBox: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  placeholderText: { fontSize: 13, color: '#9CA3AF' },
  primaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  noteText: { fontSize: 11, color: '#9CA3AF', marginTop: 10, lineHeight: 15 },
  infoBox: {
    backgroundColor: '#F5F3FF',
    borderRadius: 10,
    padding: 12,
    marginTop: 14,
  },
  infoTitle: { fontSize: 13, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
  infoText: { fontSize: 12, color: '#4B5563', lineHeight: 17 },
  helpItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  iconBadge: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  helpTextGroup: { flex: 1 },
  helpTitle: { fontSize: 14, fontWeight: 'bold', color: '#111827' },
  helpDesc: { fontSize: 12, color: '#6B7280', marginTop: 2, lineHeight: 16 },
  faqRow: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  faqText: { fontSize: 13, color: '#374151', fontWeight: '500', flex: 1, marginRight: 8 },
  bottomNav: {
    backgroundColor: '#0F0F14',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
  },
});