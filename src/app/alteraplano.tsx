import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Modal,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function AlterarPlanoScreen() {
  const [selectedPlan, setSelectedPlan] = useState<'Essencial' | 'Personalizado' | 'Premium'>('Premium');
  const [agree, setAgree] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  const irPara = (rota: string) => {
    setMenuAberto(false);
    router.push(rota as any);
  };

  const planPrices = {
    Essencial: 'R$ 99,90/mês',
    Personalizado: 'R$ 139,90/mês',
    Premium: 'R$ 159,90/mês',
  };

  const handleSolicitarAlteracao = () => {
    if (!agree) {
      Alert.alert(
        'Confirmação necessária',
        'Marque a caixa confirmando que deseja realizar a alteração com a equipe.'
      );
      return;
    }

    Alert.alert(
      'Solicitação registrada',
      `Alteração para o plano ${selectedPlan} (${planPrices[selectedPlan]}) enviada para análise.`,
      [{ text: 'OK', onPress: () => router.push('/assinatura' as any) }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Topo */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/' as any)} activeOpacity={0.8}>
          <Image
            source={require('../../assets/risetoper.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setMenuAberto(true)} activeOpacity={0.7}>
          <Ionicons name="menu" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Voltar */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => (router.canGoBack() ? router.back() : router.push('/assinatura' as any))}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={16} color="#7C3AED" />
          <Text style={styles.backText}>Minha conta</Text>
        </TouchableOpacity>

        {/* Título */}
        <Text style={styles.title}>Alterar meu plano</Text>
        <Text style={styles.subtitle}>
          Compare as opções e revise suas escolhas antes de solicitar a mudança.
        </Text>

        {/* Plano Essencial */}
        <View style={[styles.card, selectedPlan === 'Essencial' && styles.selectedCard]}>
          <Text style={styles.planName}>Essencial</Text>
          <Text style={styles.planPrice}>R$ 99,90/mês</Text>
          <Text style={styles.planDesc}>
            Orientação básica e acesso ao treino do dia.
          </Text>
          <TouchableOpacity onPress={() => router.push('/ajuda' as any)} activeOpacity={0.7}>
            <Text style={styles.linkText}>Consulte os benefícios e as condições de simulação do plano.</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={selectedPlan === 'Essencial' ? styles.filledSelectedButton : styles.outlineButton}
            onPress={() => setSelectedPlan('Essencial')}
            activeOpacity={0.8}
          >
            <Text
              style={
                selectedPlan === 'Essencial'
                  ? styles.filledSelectedButtonText
                  : styles.outlineButtonText
              }
            >
              {selectedPlan === 'Essencial' ? 'Essencial selecionado' : 'Selecionar Essencial'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Plano Personalizado */}
        <View style={[styles.card, selectedPlan === 'Personalizado' && styles.selectedCard]}>
          <Text style={styles.planName}>Personalizado</Text>
          <Text style={styles.planPrice}>R$ 139,90/mês</Text>
          <Text style={styles.planDesc}>
            Acompanhamento mensal com suporte completo para seu treino.
          </Text>
          <TouchableOpacity onPress={() => router.push('/ajuda' as any)} activeOpacity={0.7}>
            <Text style={styles.linkText}>Consulte os benefícios e as condições de simulação do plano.</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={selectedPlan === 'Personalizado' ? styles.filledSelectedButton : styles.outlineButton}
            onPress={() => setSelectedPlan('Personalizado')}
            activeOpacity={0.8}
          >
            <Text
              style={
                selectedPlan === 'Personalizado'
                  ? styles.filledSelectedButtonText
                  : styles.outlineButtonText
              }
            >
              {selectedPlan === 'Personalizado' ? 'Personalizado selecionado' : 'Plano atual'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Plano Premium */}
        <View style={[styles.card, selectedPlan === 'Premium' && styles.selectedCard]}>
          <Text style={styles.planName}>Premium</Text>
          <Text style={styles.planPrice}>R$ 159,90/mês</Text>
          <Text style={styles.planDesc}>
            Mais acesso profissional e benefícios para acompanhamento continuo.
          </Text>
          <TouchableOpacity onPress={() => router.push('/ajuda' as any)} activeOpacity={0.7}>
            <Text style={styles.linkText}>Consulte os benefícios e as condições de simulação do plano.</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={selectedPlan === 'Premium' ? styles.filledSelectedButton : styles.outlineButton}
            onPress={() => setSelectedPlan('Premium')}
            activeOpacity={0.8}
          >
            <Text
              style={
                selectedPlan === 'Premium'
                  ? styles.filledSelectedButtonText
                  : styles.outlineButtonText
              }
            >
              {selectedPlan === 'Premium' ? 'Premium selecionado' : 'Selecionar Premium'}
            </Text>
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
          <Text style={styles.itemTitle}>{selectedPlan}</Text>
          <Text style={styles.itemValue}>{planPrices[selectedPlan]}</Text>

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
            activeOpacity={0.8}
          >
            <Ionicons
              name={agree ? 'checkbox' : 'square-outline'}
              size={20}
              color={agree ? '#7C3AED' : '#9CA3AF'}
            />
            <Text style={styles.checkboxLabel}>
              Já compreendi e desejo realizar a alteração com a equipe
            </Text>
          </TouchableOpacity>
        </View>

        {/* Botões */}
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={handleSolicitarAlteracao}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>Solicitar alteração de plano</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.push('/assinatura' as any)}
          activeOpacity={0.8}
        >
          <Text style={styles.secondaryButtonText}>Manter plano atual</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Navigation Bar Inferior */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => router.push('/areadoaluno' as any)} activeOpacity={0.7}>
          <Ionicons name="home-sharp" size={22} color="#7C3AED" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/equipamentos' as any)} activeOpacity={0.7}>
          <MaterialCommunityIcons name="dumbbell" size={22} color="#8E8E93" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/areadoaluno' as any)} activeOpacity={0.7}>
          <Ionicons name="stats-chart" size={22} color="#8E8E93" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/editarcontato' as any)} activeOpacity={0.7}>
          <Ionicons name="person-outline" size={22} color="#8E8E93" />
        </TouchableOpacity>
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
              {/* Explorar */}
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

              {/* Categorias */}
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

              {/* Configurações */}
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
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    backgroundColor: '#0F0F14',
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoImage: { width: 110, height: 26 },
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
  drawerOverlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
  },
  drawerBackdrop: {
    flex: 1,
  },
  drawerPanel: {
    width: 265,
    backgroundColor: '#FFFFFF',
    height: '100%',
    borderLeftWidth: 1,
    borderLeftColor: '#E5E7EB',
  },
  drawerSection: {
    paddingHorizontal: 22,
    paddingVertical: 18,
  },
  drawerSectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 14,
  },
  drawerLink: {
    paddingVertical: 9,
  },
  drawerLinkText: {
    fontSize: 15,
    fontWeight: '400',
    color: '#374151',
  },
  drawerDivider: {
    height: 1,
    backgroundColor: '#D1D5DB',
    width: '100%',
  },
});