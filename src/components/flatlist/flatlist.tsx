import { FlatList, Text } from 'react-native';

import { Card } from '@/components/card/card';
import { Produto } from '@/components/types/produto';

import { styles } from './styles';

type Props = {
  data: Produto[];
  emptyMessage?: string;
  onOpenDetails: (produto: Produto) => void;
  onEdit: (produto: Produto) => void;
  onDelete: (productId: string) => void;
};

export function ProductList({
  data,
  emptyMessage = 'Nenhum produto cadastrado.',
  onOpenDetails,
  onEdit,
  onDelete,
}: Props) {
  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={data}
      keyExtractor={(item) => item.productId}
      ListEmptyComponent={
        <Text style={styles.emptyText}>{emptyMessage}</Text>
      }
      renderItem={({ item }) => (
        <Card
          produto={item}
          onOpenDetails={onOpenDetails}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
    />
  );
}