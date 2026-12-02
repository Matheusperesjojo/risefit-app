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

interface TermsSection {
  id: string;
  anchorLabel: string;
  heading: string;
  body: string;
}

const TERMS_SECTIONS: TermsSection[] = [
  {
    id: 'sec-1',
    anchorLabel: '1. Uso do site e cadastro',
    heading: '1. Uso do site e cadastro',
    body: 'O site reúne informações sobre a academia, profissionais, planos e produtos. Para acessar áreas reservadas, mantenha os dados do cadastro corretos e sua senha protegida. Identificação da parte responsável pelos serviços e requisitos de adesão: a validar.',
  },
  {
    id: 'sec-2',
    anchorLabel: '2. Planos e adesão',
    heading: '2. Planos e adesão',
    body: 'As opções apresentadas são Essencial, Personalizado e Premium. Preços, benefícios e condições devem ser conferidos no momento da escolha. O plano somente deve ser apresentado como ativo quando a contratação aplicável estiver concluída. Regras contratuais específicas: a validar.',
  },
  {
    id: 'sec-3',
    anchorLabel: '3. Pagamentos e mudanças',
    heading: '3. Pagamentos e mudanças',
    body: 'Cobranças, renovação e alterações de plano devem seguir as condições informadas expressamente na adesão. Datas, meios de pagamento e eventuais ajustes precisam de confirmação. Este rascunho não estabelece multa, carência, fidelidade ou regras de reembolso.',
  },
  {
    id: 'sec-4',
    anchorLabel: '4. Treinos e atendimento',
    heading: '4. Treinos e atendimento',
    body: 'A Área do Aluno permite consultar treinos e registros de acompanhamento. As orientações devem ser verificadas com o profissional responsável, considerando as necessidades individuais. Agendamentos dependem da confirmação da modalidade, da data e do horário, sem promessa de disponibilidade permanente.',
  },
  {
    id: 'sec-5',
    anchorLabel: '5. Produtos da loja',
    heading: '5. Produtos da loja',
    body: 'A compra de produtos é distinta da assinatura da academia. Confira itens, quantidades, endereço, frete e condições antes da conclusão. Prazos, entrega, troca e demais condições comerciais precisam de validação e apresentação clara no fluxo de compra.',
  },
  {
    id: 'sec-6',
    anchorLabel: '6. Cancelamento e contato',
    heading: '6. Cancelamento e contato',
    body: 'Consulte as condições do plano antes de solicitar encerramento. O registro da solicitação não deve ser confundido com encerramento imediato. Etapas, efeitos e procedimentos aplicáveis: a validar. Para orientações, acesse a página de atendimento e não compartilhe senhas ou dados bancários.',
  },
];

export default function TermsOfUseScreen() {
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
        <Text style={styles.pageTitle}>Termos de uso e adesão</Text>
        <Text style={styles.pageSubtitle}>
          Orientações de uso e pontos de atenção para a adesão aos serviços.
        </Text>

        {/* Índice "Nesta página" */}
        <View style={styles.tocContainer}>
          <Text style={styles.tocHeading}>Nesta página</Text>
          {TERMS_SECTIONS.map((section) => (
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
        <View style={styles.termsCard}>
          {TERMS_SECTIONS.map((section, index) => (
            <View
              key={section.id}
              onLayout={(event) => handleSectionLayout(section.id, event)}
              style={[
                styles.sectionBlock,
                index === TERMS_SECTIONS.length - 1 && styles.sectionBlockLast,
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
  termsCard: {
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