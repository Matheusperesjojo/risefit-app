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
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function CadastroConcluidoScreen() {
  const [menuAberto, setMenuAberto] = useState(false);

  const irPara = (rota: string) => {
    setMenuAberto(false);
    router.push(rota as any);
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
          <Text style={styles.backText}>Assinatura</Text>
        </TouchableOpacity>

        {/* Ícone de Check */}
        <View style={styles.iconWrapper}>
          <View style={styles.checkCircle}>
            <Ionicons name="checkmark" size={30} color="#7C3AED" />
          </View>
        </View>

        {/* Título Centralizado */}
        <Text style={styles.centerTitle}>Tudo certo com seu cadastro!</Text>
        <Text style={styles.centerSubtitle}>
          No exemplo, seu pagamento foi aprovado e seu plano está ativo. Você já pode conhecer a Área do Aluno.
        </Text>

        {/* Card: Resumo do plano */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resumo do plano</Text>

          <Text style={styles.label}>Plano</Text>
          <Text style={styles.valueBold}>Personalizado</Text>

          <Text style={styles.label}>Mensalidade</Text>
          <Text style={styles.valueBold}>R$ 139,90/mês</Text>

          <Text style={styles.label}>Situação</Text>
          <Text style={styles.valueBold}>Ativo</Text>

          <View style={styles.divider} />

          <Text style={styles.planDesc}>
            Acompanhamento mensal com suporte completo para seu treino.
          </Text>

          <Text style={styles.label}>Próxima cobrança</Text>
          <Text style={styles.valueBold}>A confirmar</Text>
        </View>

        {/* Botões */}
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/areadoaluno' as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>Acessar Área do Aluno</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkAction}
          onPress={() => router.push('/assinatura' as any)}
          activeOpacity={0.7}
        >
          <Text style={styles.linkActionText}>Ver minha conta</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Nav */}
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
  iconWrapper: { alignItems: 'center', marginBottom: 12 },
  checkCircle: {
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
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#111827', marginBottom: 14 },
  label: { fontSize: 12, color: '#6B7280', marginTop: 10 },
  valueBold: { fontSize: 14, fontWeight: 'bold', color: '#111827', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 14 },
  planDesc: { fontSize: 13, color: '#6B7280', lineHeight: 18, marginBottom: 6 },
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