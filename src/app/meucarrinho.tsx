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
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function MeuCarrinhoScreen() {
  const [qtdCoqueteleira, setQtdCoqueteleira] = useState(1);
  const [qtdCamiseta, setQtdCamiseta] = useState(1);
  const [cep, setCep] = useState('');
  const [menuAberto, setMenuAberto] = useState(false);

  const irPara = (rota: string) => {
    setMenuAberto(false);
    router.push(rota as any);
  };

  const precoCoqueteleira = 31.97;
  const precoCamiseta = 28.90;
  const subtotal = (qtdCoqueteleira * precoCoqueteleira + qtdCamiseta * precoCamiseta).toFixed(2);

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
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push('/equipamentos' as any)}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={16} color="#7C3AED" />
          <Text style={styles.backText}>Loja</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Meu carrinho</Text>
        <Text style={styles.subtitle}>
          Confira os produtos e as quantidades antes de continuar.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Produtos selecionados</Text>

          <View style={styles.productItem}>
            <View style={styles.productThumbPlaceholder}>
              <MaterialCommunityIcons name="cup" size={24} color="#6B7280" />
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>
                Coqueteleira 1 Whey Top Taste - 600Ml Preta - Body Action
              </Text>
              <Text style={styles.productVariant}>600ml • Preta</Text>
              <Text style={styles.productPrice}>R$ 31,97</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <View style={styles.qtyBox}>
              <TouchableOpacity
                onPress={() => setQtdCoqueteleira(Math.max(1, qtdCoqueteleira - 1))}
              >
                <Text style={styles.qtyBtn}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyValue}>{qtdCoqueteleira}</Text>
              <TouchableOpacity onPress={() => setQtdCoqueteleira(qtdCoqueteleira + 1)}>
                <Text style={styles.qtyBtn}>+</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity>
              <Text style={styles.removeText}>Remover</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <View style={styles.productItem}>
            <View style={styles.productThumbPlaceholder}>
              <Ionicons name="shirt-outline" size={24} color="#6B7280" />
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>
                Camiseta Masculina Dry Fit Camisa Ultra Leve Manga Curta
              </Text>
              <Text style={styles.productVariant}>Tamanho M • Preta</Text>
              <Text style={styles.productPrice}>R$ 28,90</Text>
            </View>
          </View>

          <View style={styles.actionsRow}>
            <View style={styles.qtyBox}>
              <TouchableOpacity onPress={() => setQtdCamiseta(Math.max(1, qtdCamiseta - 1))}>
                <Text style={styles.qtyBtn}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyValue}>{qtdCamiseta}</Text>
              <TouchableOpacity onPress={() => setQtdCamiseta(qtdCamiseta + 1)}>
                <Text style={styles.qtyBtn}>+</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity>
              <Text style={styles.removeText}>Remover</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.continueShopping}
            onPress={() => router.push('/equipamentos' as any)}
            activeOpacity={0.7}
          >
            <Text style={styles.continueShoppingText}>Continuar comprando {'>'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Calcular frete</Text>

          <Text style={styles.label}>CEP de entrega</Text>
          <TextInput
            style={styles.input}
            placeholder="00000-000"
            value={cep}
            onChangeText={setCep}
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => Alert.alert('Frete', 'Consulta de frete em validação.')}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryButtonText}>Calcular</Text>
          </TouchableOpacity>

          <Text style={styles.helperText}>
            Prazo, valor de entrega e confirmação a consultar.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resumo da compra</Text>

          <Text style={styles.label}>Produtos (2 itens)</Text>
          <Text style={styles.valueBold}>R$ {String(subtotal).replace('.', ',')}</Text>

          <Text style={styles.label}>Frete</Text>
          <Text style={styles.valueBold}>A confirmar</Text>

          <Text style={styles.label}>Subtotal dos produtos</Text>
          <Text style={styles.valueBold}>R$ {String(subtotal).replace('.', ',')}</Text>

          <Text style={styles.label}>Total com frete</Text>
          <Text style={styles.valueBold}>A confirmar</Text>

          <Text style={styles.helperText}>
            Compra de produtos da loja RiseFit, separada da assinatura de academia.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.push('/pagamento' as any)}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>Continuar para entrega e pagamento</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          onPress={() => router.push('/areadoaluno' as any)}
          activeOpacity={0.7}
        >
          <Ionicons name="home-sharp" size={22} color="#7C3AED" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/equipamentos' as any)}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="dumbbell" size={22} color="#8E8E93" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/explore' as any)}
          activeOpacity={0.7}
        >
          <Ionicons name="stats-chart" size={22} color="#8E8E93" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => router.push('/editarcontato' as any)}
          activeOpacity={0.7}
        >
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
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  backText: { color: '#7C3AED', marginLeft: 4, fontWeight: '600' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#111827', marginBottom: 6 },
  subtitle: { fontSize: 13, color: '#6B7280', marginBottom: 18 },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardTitle: { fontSize: 17, fontWeight: 'bold', color: '#111827', marginBottom: 14 },
  productItem: { flexDirection: 'row', alignItems: 'flex-start' },
  productThumbPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  productInfo: { flex: 1 },
  productName: { fontSize: 13, fontWeight: 'bold', color: '#111827', lineHeight: 18 },
  productVariant: { fontSize: 12, color: '#6B7280', marginTop: 4 },
  productPrice: { fontSize: 14, fontWeight: 'bold', color: '#111827', marginTop: 4 },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  qtyBtn: { fontSize: 16, fontWeight: 'bold', color: '#374151', paddingHorizontal: 8 },
  qtyValue: { fontSize: 13, fontWeight: '600', color: '#111827', marginHorizontal: 6 },
  removeText: { fontSize: 12, color: '#7C3AED', fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 14 },
  continueShopping: { marginTop: 14 },
  continueShoppingText: { fontSize: 13, color: '#7C3AED', fontWeight: '600' },
  label: { fontSize: 12, color: '#6B7280', marginTop: 10, marginBottom: 4 },
  valueBold: { fontSize: 14, fontWeight: 'bold', color: '#111827' },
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
  primaryButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  primaryButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 14 },
  helperText: { fontSize: 11, color: '#9CA3AF', marginTop: 10, lineHeight: 15 },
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