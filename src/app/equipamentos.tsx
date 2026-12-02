import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

interface ProductItem {
  id: string;
  title: string;
  price: string;
  imageUri: string;
}

const EXPLORE_LINKS = ['Mais vendidos', 'Novidades na RiseFit', 'Produtos em Alta'];
const CATEGORY_LINKS = ['Roupas', 'Suplementos', 'Acessórios', 'Calçados', 'Bolsas e mochilas'];
const SETTINGS_LINKS = ['Faça seu login', 'Contato', 'Minha conta'];

const LAUNCH_PRODUCTS: ProductItem[] = [
  {
    id: 'p1',
    title: 'Coqueteleira 3 Whey Top Taste - 600ml Prata - Body Action',
    price: 'R$ 21,67',
    imageUri: '', // Coloca aqui o link da imagem do produto 1
  },
  {
    id: 'p2',
    title: 'Camiseta Masculina Dry Fit Fitness Ultra Sem Manga Suor',
    price: 'R$ 29,90',
    imageUri: '', // Coloca aqui o link da imagem do produto 2
  },
  {
    id: 'p3',
    title: 'Kit 3x Whey Pro 900g (2kg Total) - Whey Protein Concentrado Max Titanium',
    price: 'R$ 102,56',
    imageUri: '', // Coloca aqui o link da imagem do produto 3
  },
  {
    id: 'p4',
    title: 'Creatina Em Gominho Creatina Suplemento 90 Gomas Gummy -',
    price: 'R$ 109,90',
    imageUri: '', // Coloca aqui o link da imagem do produto 4
  },
];

export default function StoreScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LAUNCH_PRODUCTS;
    return LAUNCH_PRODUCTS.filter((item) =>
      item.title.toLowerCase().includes(q)
    );
  }, [searchQuery]);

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
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setSidebarVisible((prev) => !prev)}
          activeOpacity={0.7}
        >
          <Feather name="menu" size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Corpo com Menu Lateral + Área Principal */}
      <View style={styles.mainWrapper}>
        {sidebarVisible && (
          <ScrollView
            style={styles.sidebar}
            contentContainerStyle={styles.sidebarContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Secção Explorar */}
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarHeading}>Explorar</Text>
              {EXPLORE_LINKS.map((label) => (
                <TouchableOpacity key={label} style={styles.sidebarLink} activeOpacity={0.7}>
                  <Text style={styles.sidebarLinkText}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.sidebarDivider} />

            {/* Secção Categorias */}
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarHeading}>Categorias</Text>
              {CATEGORY_LINKS.map((label) => (
                <TouchableOpacity key={label} style={styles.sidebarLink} activeOpacity={0.7}>
                  <Text style={styles.sidebarLinkText}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.sidebarDivider} />

            {/* Secção Configurações */}
            <View style={styles.sidebarSection}>
              <Text style={styles.sidebarHeading}>Configurações</Text>
              {SETTINGS_LINKS.map((label) => (
                <TouchableOpacity key={label} style={styles.sidebarLink} activeOpacity={0.7}>
                  <Text style={styles.sidebarLinkText}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

        {/* Conteúdo Principal da Loja */}
        <ScrollView
          style={styles.storeScroll}
          contentContainerStyle={styles.storeContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.heroTitle}>EQUIPAMENTOS E SUPLEMENTOS</Text>
          <Text style={styles.heroSubtitle}>
            Tudo o que você precisa para potencializar seus treinos e alcançar seus objetivos com qualidade e confiança
          </Text>

          {/* Barra de Pesquisa */}
          <View style={styles.searchBox}>
            <Feather name="search" size={16} color="#374151" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="BUSQUE NA RISEFIT..."
              placeholderTextColor="#9ca3af"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
            />
          </View>

          {/* Primeira Secção: Lançamentos */}
          <Text style={styles.sectionTitle}>Lançamentos</Text>
          <View style={styles.productsRow}>
            {filteredProducts.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={styles.productCard}
                activeOpacity={0.8}
              >
                <View style={styles.productImageBox}>
                  {product.imageUri ? (
                    <Image
                      source={{ uri: product.imageUri }}
                      style={styles.productImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <View style={styles.productImagePlaceholder}>
                      <MaterialCommunityIcons name="image-outline" size={24} color="#9ca3af" />
                    </View>
                  )}
                </View>
                <Text style={styles.productTitle} numberOfLines={3}>
                  {product.title}
                </Text>
                <Text style={styles.productPrice}>{product.price}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Segunda Secção: Lançamentos */}
          <Text style={styles.sectionTitle}>Lançamentos</Text>
          <View style={styles.productsRow}>
            {filteredProducts.map((product) => (
              <TouchableOpacity
                key={`${product.id}-dup`}
                style={styles.productCard}
                activeOpacity={0.8}
              >
                <View style={styles.productImageBox}>
                  {product.imageUri ? (
                    <Image
                      source={{ uri: product.imageUri }}
                      style={styles.productImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <View style={styles.productImagePlaceholder}>
                      <MaterialCommunityIcons name="image-outline" size={24} color="#9ca3af" />
                    </View>
                  )}
                </View>
                <Text style={styles.productTitle} numberOfLines={3}>
                  {product.title}
                </Text>
                <Text style={styles.productPrice}>{product.price}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>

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
  mainWrapper: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#e5e7eb',
  },
  /* Menu Lateral Esquerdo */
  sidebar: {
    width: 132,
    backgroundColor: '#ffffff',
    borderRightWidth: 1,
    borderRightColor: '#d1d5db',
  },
  sidebarContent: {
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  sidebarSection: {
    marginBottom: 8,
  },
  sidebarHeading: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  sidebarLink: {
    paddingVertical: 5,
  },
  sidebarLinkText: {
    fontSize: 11,
    color: '#4b5563',
  },
  sidebarDivider: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 10,
  },
  /* Área Principal da Loja */
  storeScroll: {
    flex: 1,
    backgroundColor: '#e5e7eb',
  },
  storeContent: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 28,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 11,
    color: '#4b5563',
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#d1d5db',
    paddingHorizontal: 12,
    height: 38,
    marginBottom: 24,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 11,
    color: '#111827',
    paddingVertical: 0,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  productsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  productCard: {
    width: 148,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  productImageBox: {
    height: 92,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  productImagePlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productTitle: {
    fontSize: 10,
    color: '#111827',
    lineHeight: 14,
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 12,
    fontWeight: '800',
    color: '#111827',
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