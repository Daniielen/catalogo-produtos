import { Pressable, Text, View } from 'react-native';
import { Produto } from '@/components/types/produto';
import { styles } from './styles';

type Props = {
  produto: Produto;
  onOpenDetails: (produto: Produto) => void;
  onEdit: (produto: Produto) => void;
  onDelete: (id: string) => void;
};

export function Card({ produto, onOpenDetails, onEdit, onDelete }: Props) {
  const formattedPrice = produto.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{produto.name}</Text>

      <Text style={styles.description}>{produto.description}</Text>

      <Text style={styles.price}>{formattedPrice}</Text>

      <View style={styles.actions}>
        <Pressable
          style={styles.detailsButton}
          onPress={() => onOpenDetails(produto)}
        >
          <Text style={styles.detailsText}>Ver detalhes</Text>
        </Pressable>

        <View style={styles.crudActions}>
          <Pressable onPress={() => onEdit(produto)}>
            <Text style={styles.editText}>Editar</Text>
          </Pressable>

          <Pressable onPress={() => onDelete(produto.productId)}>
            <Text style={styles.deleteText}>Excluir</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}