import AsyncStorage from '@react-native-async-storage/async-storage';

import { Produto } from '@/components/types/produto';

const STORAGE_KEY = '@catalogo:produtos_v2';

export async function listarProdutos(): Promise<Produto[]> {
  try {
    const dados = await AsyncStorage.getItem(STORAGE_KEY);
    if (!dados) return [];

    const lista = JSON.parse(dados);
    return Array.isArray(lista)
      ? lista.filter((item) => item && typeof item.name === 'string')
      : [];
  } catch (error) {
    console.error('Erro ao listar produtos:', error);
    return [];
  }
}

export async function cadastrarProduto(
  novo: Omit<Produto, "productId">
): Promise<Produto[]> {
  const listaAtual = await listarProdutos();
  const produtoComId: Produto = {
    productId: String(Date.now()),
    ...novo,
  };

  const novaLista = [...listaAtual, produtoComId];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
  return novaLista;
}

export async function atualizarProduto(
  produtoEditado: Produto
): Promise<Produto[]> {
  const listaAtual = await listarProdutos();
  const novaLista = listaAtual.map((item) =>
    item.productId === produtoEditado.productId ? produtoEditado : item
  );

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
  return novaLista;
}

export async function deletarProduto(id: string): Promise<Produto[]> {
  const listaAtual = await listarProdutos();
  const novaLista = listaAtual.filter((item) => item.productId !== id);

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(novaLista));
  return novaLista;
}
