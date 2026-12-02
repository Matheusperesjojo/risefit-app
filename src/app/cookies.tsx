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

interface CookieSection {
  id: string;
  anchorLabel: string;
  heading: string;
  body: string;
}

const COOKIE_SECTIONS: CookieSection[] = [
  {
    id: 'sec-1',
    anchorLabel: '1. O que são cookies',
    heading: '1. O que são cookies',
    body: 'Cookies são pequenos registros que um site pode armazenar no navegador para reconhecer informações de navegação. Tecnologias semelhantes também devem ser consideradas na revisão desta página.',
  },
  {
    id: 'sec-2',
    anchorLabel: '2. Categorias de uso',
    heading: '2. Categorias de uso',
    body: 'As categorias a revisar incluem recursos necessários ao funcionamento, preferências, métricas de uso e comunicações ou publicidade, quando existentes. A presença de uma categoria na estrutura não significa que ela já esteja utilizada pela RiseFit.',
  },
  {
    id: 'sec-3',
    anchorLabel: '3. Inventário a validar',
    heading: '3. Inventário a validar',
    body: 'Antes da publicação, é necessário confirmar quais tecnologias são utilizadas, seus nomes, suas finalidades, responsáveis ou duração. Fornecedores e eventuais destinatários: a validar. Nenhuma ferramenta específica é confirmada nesta versão.',
  },
  {
    id: 'sec-4',
    anchorLabel: '4. Preferências de navegação',
    heading: '4. Preferências de navegação',
    body: 'Você pode consultar as configurações do navegador para gerenciar o armazenamento de cookies. A restrição de recursos necessários pode afetar partes da navegação. Os controles específicos do site e o tratamento das escolhas devem ser validados antes de sua apresentação como disponíveis.',
  },
  {
    id: 'sec-5',
    anchorLabel: '5. Revisão e atendimento',
    heading: '5. Revisão e atendimento',
    body: 'As informações desta página devem acompanhar o inventário real de tecnologias do site, versão, data de atualização e procedimentos de revisão: a validar. Para dúvidas, utilize a página de atendimento. Consulte também a Política de Privacidade preliminar.',
  },
];

export default function CookiePolicyScreen() {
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
        <Text style={styles.pageTitle}>Política de Cookies</Text>
        <Text style={styles.pageSubtitle}>
          Entenda o uso de registros de navegação e os pontos em revisão.
        </Text>

        {/* Índice "Nesta página" */}
        <View style={styles.tocContainer}>
          <Text style={styles.tocHeading}>Nesta página</Text>
          {COOKIE_SECTIONS.map((section) => (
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
        <View style={styles.cookieCard}>
          {COOKIE_SECTIONS.map((section, index) => (
            <View
              key={section.id}
              onLayout={(event) => handleSectionLayout(section.id, event)}
              style={[
                styles.sectionBlock,
                index === COOKIE_SECTIONS.length - 1 && styles.sectionBlockLast,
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
  cookieCard: {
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