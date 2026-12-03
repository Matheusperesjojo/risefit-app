import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

interface ExerciseItem {
  id: number;
  name: string;
  details: string;
}

const TODAY_EXERCISES: ExerciseItem[] = [
  { id: 1, name: 'Barra fixa', details: '3 séries · 10 repetições' },
  { id: 2, name: 'Remada curvada', details: '4 séries · 12 repetições' },
  { id: 3, name: 'Puxada alta', details: '3 séries · 8 a 12 repetições' },
  { id: 4, name: 'Rosca direta', details: '3 séries · 8 a 12 repetições' },
  { id: 5, name: 'Rosca alternada', details: '3 séries · 10 a 12 repetições' },
];

const WEEKLY_STATS = [
  { id: 'time', label: 'Tempo de treino', value: '0h 00min', diff: '-0%', icon: 'clock' as const },
  { id: 'calories', label: 'Calorias gastas', value: '0 kcal', diff: '-0%', icon: 'flame' as const },
  { id: 'load', label: 'Carga total', value: '0 kg', diff: '-0%', icon: 'weight' as const },
];

export default function StudentAreaScreen() {
  const [menuAberto, setMenuAberto] = useState(false);

  const irPara = (rota: string) => {
    setMenuAberto(false);
    router.push(rota as any);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.push('/')} activeOpacity={0.8}>
          <Image
            source={require('../../assets/risetoper.png')}
            style={styles.topLogo}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setMenuAberto(true)}
          activeOpacity={0.7}
        >
          <Feather name="menu" size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner Hero Escuro */}
        <View style={styles.heroBanner}>
          <View style={styles.heroPurpleAccent} />

          <View style={styles.heroImageWrapper}>
            <Image
              source={{
                uri: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
              }}
              style={styles.heroImage}
              resizeMode="cover"
            />
          </View>

          <View style={styles.dotsGrid}>
            {[0, 1, 2].map((row) => (
              <View key={row} style={styles.dotsRow}>
                {[0, 1, 2, 3].map((col) => (
                  <View key={col} style={styles.dot} />
                ))}
              </View>
            ))}
          </View>

          <View style={styles.heroTitleContainer}>
            <Text style={styles.heroTitleWhite}>ÁREA DO</Text>
            <Text style={styles.heroTitlePurple}>ALUNO</Text>
          </View>

          <View style={styles.chevronsContainer}>
            <View style={[styles.chevronPurple, { top: 0, left: 0 }]} />
            <View style={[styles.chevronPurple, { top: 18, left: 4 }]} />
            <View style={[styles.chevronPurple, { top: 36, left: 8 }]} />
          </View>
        </View>

        <View style={styles.cardsArea}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Treino de hoje</Text>
              <TouchableOpacity
                onPress={() => router.push('/equipamentos')}
                activeOpacity={0.7}
              >
                <Text style={styles.linkText}>Ver todos →</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.exerciseList}>
              {TODAY_EXERCISES.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.exerciseRow}
                  onPress={() =>
                    router.push({
                      pathname: '/equipamentos',
                      params: { exercicio: item.name },
                    })
                  }
                  activeOpacity={0.7}
                >
                  <View style={styles.numberCircle}>
                    <Text style={styles.numberCircleText}>{item.id}</Text>
                  </View>

                  <View style={styles.exerciseInfo}>
                    <Text style={styles.exerciseName}>{item.name}</Text>
                    <Text style={styles.exerciseDetails}>{item.details}</Text>
                  </View>

                  <Feather name="chevron-right" size={18} color="#6b7280" />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Resumo da semana</Text>
              <TouchableOpacity
                onPress={() => router.push('/explore')}
                activeOpacity={0.7}
              >
                <Text style={styles.linkText}>Ver detalhes →</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.progressSection}>
              <View style={styles.ringOuter}>
                <View style={styles.ringInner}>
                  <Text style={styles.ringText}>
                    <Text style={styles.ringBold}>0</Text>/5
                  </Text>
                </View>
              </View>

              <View style={styles.progressLabels}>
                <Text style={styles.progressTitle}>Treino</Text>
                <Text style={styles.progressSubtitle}>Treinos concluídos</Text>
              </View>
            </View>

            <View style={styles.statsList}>
              {WEEKLY_STATS.map((stat, index) => (
                <TouchableOpacity
                  key={stat.id}
                  style={[
                    styles.statRow,
                    index === WEEKLY_STATS.length - 1 && styles.statRowLast,
                  ]}
                  onPress={() =>
                    Alert.alert(stat.label, `Valor atual: ${stat.value} (${stat.diff})`)
                  }
                  activeOpacity={0.7}
                >
                  <View style={styles.statIconCircle}>
                    {stat.icon === 'clock' && (
                      <Feather name="clock" size={18} color="#374151" />
                    )}
                    {stat.icon === 'flame' && (
                      <MaterialCommunityIcons name="fire" size={19} color="#374151" />
                    )}
                    {stat.icon === 'weight' && (
                      <MaterialCommunityIcons name="weight" size={18} color="#374151" />
                    )}
                  </View>

                  <View style={styles.statTextGroup}>
                    <Text style={styles.statLabel}>{stat.label}</Text>
                    <Text style={styles.statValue}>{stat.value}</Text>
                  </View>

                  <Text style={styles.statDiff}>{stat.diff}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/')}
          activeOpacity={0.7}
        >
          <Feather name="home" size={22} color="#8b5cf6" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/equipamentos')}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="dumbbell" size={22} color="#9ca3af" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/explore')}
          activeOpacity={0.7}
        >
          <Feather name="bar-chart-2" size={22} color="#9ca3af" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/assinatura')}
          activeOpacity={0.7}
        >
          <Feather name="user" size={22} color="#9ca3af" />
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
    backgroundColor: '#f3f4f6',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  heroBanner: {
    backgroundColor: '#0b0910',
    paddingTop: 14,
    paddingBottom: 26,
    paddingHorizontal: 18,
    position: 'relative',
    overflow: 'hidden',
  },
  heroPurpleAccent: {
    position: 'absolute',
    top: 10,
    left: 0,
    width: 24,
    height: 90,
    backgroundColor: '#7c3aed',
    transform: [{ skewY: '-18deg' }],
  },
  heroImageWrapper: {
    width: '62%',
    height: 155,
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  dotsGrid: {
    position: 'absolute',
    top: 18,
    right: 28,
    gap: 10,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 14,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#6d28d9',
  },
  heroTitleContainer: {
    position: 'absolute',
    right: 20,
    top: 78,
    alignItems: 'flex-end',
  },
  heroTitleWhite: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: -0.5,
    lineHeight: 32,
  },
  heroTitlePurple: {
    color: '#7c3aed',
    fontSize: 34,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: -0.5,
    lineHeight: 36,
  },
  chevronsContainer: {
    position: 'absolute',
    bottom: 12,
    left: 56,
    width: 40,
    height: 62,
  },
  chevronPurple: {
    width: 14,
    height: 18,
    backgroundColor: '#7c3aed',
    transform: [{ skewX: '-25deg' }],
    borderRadius: 2,
  },
  cardsArea: {
    paddingHorizontal: 14,
    paddingTop: 18,
    gap: 18,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  linkText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#7c3aed',
  },
  exerciseList: {
    gap: 10,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#ffffff',
  },
  numberCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: '#374151',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  numberCircleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  exerciseDetails: {
    fontSize: 12,
    color: '#6b7280',
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 18,
  },
  ringOuter: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 9,
    borderColor: '#d1d5db',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  ringBold: {
    color: '#111827',
    fontWeight: '700',
  },
  progressLabels: {
    flex: 1,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  progressSubtitle: {
    fontSize: 13,
    color: '#6b7280',
  },
  statsList: {
    marginTop: 4,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  statRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 4,
  },
  statIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#e5e7eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  statTextGroup: {
    flex: 1,
  },
  statLabel: {
    fontSize: 11,
    color: '#6b7280',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
  },
  statDiff: {
    fontSize: 11,
    color: '#6b7280',
    fontWeight: '500',
  },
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