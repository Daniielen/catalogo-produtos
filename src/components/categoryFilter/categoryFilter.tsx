import { Pressable, ScrollView, Text } from 'react-native';

import { styles } from './styles';

type Props = {
  categorias: string[];
  categoriaSelecionada: string;
  onSelectCategoria: (categoria: string) => void;
};

export function CategoryFilter({
  categorias,
  categoriaSelecionada,
  onSelectCategoria,
}: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {categorias.map((categoria) => {
        const ativo = categoria === categoriaSelecionada;

        return (
          <Pressable
            key={categoria}
            style={[styles.chip, ativo && styles.chipAtivo]}
            onPress={() => onSelectCategoria(categoria)}
          >
            <Text style={[styles.chipTexto, ativo && styles.chipTextoAtivo]}>
              {categoria}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}