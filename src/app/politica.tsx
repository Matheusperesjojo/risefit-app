import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  LayoutChangeEvent,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

interface PolicySection {
  id: string;
  anchorLabel: string;
  heading: string;
  body: string;
}

const POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'sec-1',
    anchorLabel: '1. Sobre esta política',
    heading: '1. Sobre esta política',
    body: 'Esta página apresenta, para revisão, como as informações de quem usa o site ou a Área do aluno devem ser tratadas. Identificação do responsável pelo tratamento, razão social e demais dados institucionais: a validar antes da publicação.',
  },
  {
    id: 'sec-2',
    anchorLabel: '2. Informações do cadastro',
    heading: '2. Informações do cadastro',
    body: 'O cadastro pode incluir nome, CPF, e-mail, telefone e endereço informado no fluxo de adesão. Registros de treino e solicitações de atendimento também podem fazer parte da experiência. O inventário de dados efetivamente coletados deve ser validado.',
  },
  {
    id: 'sec-3',
    anchorLabel: '3. Uso das informações',
    heading: '3. Uso das informações',
    body: 'As informações do cadastro servem à identificação, à administração da conta e à comunicação sobre os serviços solicitados. As finalidades detalhadas e os fundamentos aplicáveis a cada tratamento precisam de revisão jurídica. Comunicações de marketing devem ser tratadas separadamente das comunicações do serviço.',
  },
  {
    id: 'sec-4',
    anchorLabel: '4. Compartilhamento e proteção',
    heading: '4. Compartilhamento e proteção',
    body: 'A lista de destinatários, prestadores envolvidos e as responsabilidades de cada parte ainda devem ser conferidas. Não informe senhas ou dados de cartão em mensagens de atendimento. Medidas técnicas e administrativas de proteção: a validar com o responsável pelo serviço.',
  },
  {
    id: 'sec-5',
    anchorLabel: '5. Suas solicitações',
    heading: '5. Suas solicitações',
    body: 'Para manifestações sobre acesso, correção ou outras questões relacionadas a seus dados, utilize a página de atendimento. Os canais específicos de privacidade e a identificação de eventual responsável devem ser validados antes da publicação. Não inclua dados sensíveis desnecessários na mensagem.',
  },
  {
    id: 'sec-6',
    anchorLabel: '6. Guarda e atualização',
    heading: '6. Guarda e atualização',
    body: 'Os critérios de guarda, eliminação e revisão dos dados dependem das finalidades e das obrigações aplicáveis. Prazos e procedimentos: a validar. Alterações nesta política devem ser identificadas por versão e data após aprovação do conteúdo.',
  },
];

export default function PrivacyPolicyScreen() {
  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [sectionOffsets, setSectionOffsets] = useState<Record<string, number>>({});

  const handleSectionLayout = (id: string, event: LayoutChangeEvent) => {
    const y = event.nativeEvent.layout.y;
    setSectionOffsets((prev) => ({ ...prev, [id]: y }));
  };

  const scrollToSection = (id: string) => {
    const offset = sectionOffsets[id];
    if (typeof offset === 'number' && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: Math.max(0, offset - 12), animated: true });
    }
  };

  const scrollToTop = () => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <Image
          source={{ uri: '' }} // Coloca aqui o link da logo do topo
          style={styles.topLogo}
          resizeMode="contain"
        />
        <TouchableOpacity style={styles.menuButton} activeOpacity={0.7}>
          <Feather name="menu" size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Conteúdo Principal */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Link Voltar */}
        <TouchableOpacity
          style={styles.backLinkBtn}
          onPress={scrollToTop}
          activeOpacity={0.7}
        >
          <Text style={styles.backLinkText}>← Políticas</Text>
        </TouchableOpacity>

        {/* Cabeçalho da Página */}
        <Text style={styles.pageTitle}>Política de Privacidade</Text>
        <Text style={styles.pageSubtitle}>
          Informações sobre o uso de dados e os caminhos para solicitar orientação.
        </Text>

        {/* Índice "Nesta página" */}
        <View style={styles.tocContainer}>
          <Text style={styles.tocHeading}>Nesta página</Text>
          {POLICY_SECTIONS.map((section) => (
            <TouchableOpacity
              key={section.id}
              style={styles.tocItem}
              onPress={() => scrollToSection(section.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.tocItemText}>{section.anchorLabel}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Card Branco com as Secções */}
        <View style={styles.policyCard}>
          {POLICY_SECTIONS.map((section, index) => (
            <View
              key={section.id}
              onLayout={(event) => handleSectionLayout(section.id, event)}
              style={[
                styles.sectionBlock,
                index === POLICY_SECTIONS.length - 1 && styles.sectionBlockLast,
              ]}
            >
              <Text style={styles.sectionHeading}>{section.heading}</Text>
              <Text style={styles.sectionBody}>{section.body}</Text>
            </View>
          ))}

          {/* Link no rodapé do card */}
          <TouchableOpacity style={styles.supportLinkBtn} activeOpacity={0.7}>
            <Text style={styles.supportLinkText}>Ir para atendimento →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Feather name="home" size={22} color="#8b5cf6" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <MaterialCommunityIcons name="dumbbell" size={22} color="#9ca3af" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Feather name="bar-chart-2" size={22} color="#9ca3af" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} activeOpacity={0.7}>
          <Feather name="user" size={22} color="#9ca3af" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0d0914',
  },
  topBar: {
    backgroundColor: '#0d0914',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  topLogo: {
    width: 110,
    height: 26,
  },
  menuButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 32,
  },
  backLinkBtn: {
    alignSelf: 'flex-start',
    marginBottom: 14,
  },
  backLinkText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#7c3aed',
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: -0.4,
    marginBottom: 8,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 22,
  },
  /* Índice Nesta página */
  tocContainer: {
    paddingBottom: 20,
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  tocHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  tocItem: {
    paddingVertical: 5,
  },
  tocItemText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#7c3aed',
  },
  /* Card das secções */
  policyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#f3f4f6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionBlock: {
    paddingBottom: 18,
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  sectionBlockLast: {
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  sectionBody: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 20,
  },
  supportLinkBtn: {
    alignSelf: 'flex-start',
    paddingTop: 4,
  },
  supportLinkText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#7c3aed',
  },
  /* Bottom Nav */
  bottomNav: {
    backgroundColor: '#0b0c10',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#1f2937',
  },
  navItem: {
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});