import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
// import { Button, Text, View, TextInput } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Button } from '@/components/button/button';
import { CategoryFilter } from '@/components/categoryFilter/categoryFilter';
import { ProductList } from '@/components/flatlist/flatlist';
import { Input } from '@/components/input/input';
import { Produto } from '@/components/types/produto';
import { RootStackParamList } from '@/routes/navigationTypes';
import {
  atualizarProduto,
  cadastrarProduto,
  deletarProduto,
  listarProdutos,
} from '@/services/produtoStorange';

import { styles } from './styles';

// add props
type Props = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

// add parâmetros
export function Home({ navigation }: Props) {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  // estados dos filtros
  const [buscaNome, setBuscaNome] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todas');

  useEffect(() => {
    async function carregarProdutos() {
      const dadosSalvos = await listarProdutos();
      setProdutos(dadosSalvos);
    }

    carregarProdutos();
  }, []);

  function limparFormulario() {
    setName('');
    setDescription('');
    setCategory('');
    setPrice('');
    setEditingId(null);
  }

  async function handleSalvar() {
    if (
      !name.trim() ||
      !description.trim() ||
      !category.trim() ||
      !price.trim()
    ) {
      Alert.alert('Atenção', 'Preencha nome, descrição, categoria e preço.');
      return;
    }

    const precoNumerico = Number(price.replace(',', '.'));
    if (Number.isNaN(precoNumerico)) {
      Alert.alert('Atenção', 'Informe um preço válido.');
      return;
    }

    if (editingId) {
      const listaAtualizada = await atualizarProduto({
        productId: editingId,
        name: name.trim(),
        description: description.trim(),
        category: category.trim(),
        price: precoNumerico,
      });
      setProdutos(listaAtualizada);
    } else {
      const listaAtualizada = await cadastrarProduto({
        name: name.trim(),
        description: description.trim(),
        category: category.trim(),
        price: precoNumerico,
      });
      setProdutos(listaAtualizada);
    }

    limparFormulario();
  }

  function handleEditar(produto: Produto) {
    setEditingId(produto.productId);
    setName(produto.name);
    setDescription(produto.description);
    setCategory(produto.category ?? '');
    setPrice(String(produto.price));
  }

  async function handleDeletar(productId: string) {
    const listaAtualizada = await deletarProduto(productId);
    setProdutos(listaAtualizada);

    if (editingId === productId) {
      limparFormulario();
    }
  }

  /* Substituído pela versão dinâmica que recebe o produto selecionado na lista
  function handleOpenDetails() {
    navigation.navigate('Details', {
      productId: '1',
      name: 'Notebook',
      description:
        'Notebook com 16 GB de memória RAM e armazenamento SSD.',
      price: 3500,
    });
  }
  */

  function handleOpenDetails(produto: Produto) {
    navigation.navigate('Details', {
      productId: produto.productId,
      name: produto.name,
      description: produto.description,
      price: produto.price,
      category: produto.category
    });
  }

  // extrai categorias únicas cadastradas para montar os botões de filtro
  const categoriasDisponiveis = [
    'Todas',
    ...Array.from(
      new Set(
        produtos
          .map((item) => item.category?.trim())
          .filter((item): item is string => Boolean(item))
      )
    ),
  ];

  // aplica busca por nome e filtro por categoria simultaneamente
  const produtosFiltrados = produtos.filter((item) => {
    const correspondeNome = (item.name ?? '')
      .toLowerCase()
      .includes(buscaNome.trim().toLowerCase());

    const correspondeCategoria =
      categoriaSelecionada === 'Todas' ||
      (item.category ?? '').toLowerCase() ===
        categoriaSelecionada.toLowerCase();

    return correspondeNome && correspondeCategoria;
  });

  const temFiltroAtivo =
    buscaNome.trim() !== '' || categoriaSelecionada !== 'Todas';

  const mensagemListaVazia = temFiltroAtivo
    ? 'Nenhum produto encontrado para a busca ou categoria selecionada.'
    : 'Nenhum produto cadastrado.';

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        {/* <TextInput
            placeholder="Nome do item..."
            onChangeText={() => ""}
        /> */}

        <Input
          placeholder="Nome do item..."
          value={name}
          onChangeText={setName}
        />

        <Input
          placeholder="Descrição do item..."
          value={description}
          onChangeText={setDescription}
        />

        <Input
          placeholder="Categoria (ex: Eletrônicos)..."
          value={category}
          onChangeText={setCategory}
        />

        <Input
          placeholder="Preço (ex: 3500)..."
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <Button
          title={editingId ? 'Salvar alterações' : 'Cadastrar item'}
          onPress={handleSalvar}
          isEditing={Boolean(editingId)}
        />
      </View>

      <View style={styles.filtros}>
        <Input
          placeholder="Buscar produto por nome..."
          value={buscaNome}
          onChangeText={setBuscaNome}
        />

        <CategoryFilter
          categorias={categoriasDisponiveis}
          categoriaSelecionada={categoriaSelecionada}
          onSelectCategoria={setCategoriaSelecionada}
        />
      </View>

      <ProductList
        data={produtosFiltrados}
        emptyMessage={mensagemListaVazia}
        onOpenDetails={handleOpenDetails}
        onEdit={handleEditar}
        onDelete={handleDeletar}
      />

      {/* Removido da Home pois estava fazendo o papel estático de Details
      <View style={styles.card}>
        <Text style={styles.title}>
          Notebook
        </Text>

        <Text style={styles.description}>
          Notebook com 16 GB de memória RAM e armazenamento SSD.
        </Text>

        <Text style={styles.price}>
          R$ 3.500,00
        </Text>

        <Button
          title="Ver detalhes"
          onPress={handleOpenDetails}
        />
      </View>
      */}
    </View>
  );
}