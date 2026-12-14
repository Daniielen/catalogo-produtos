import { Button, Text, View } from "react-native";
// addd a importação
import { NativeStackScreenProps } from '@react-navigation/native-stack';
// addd a importação
import { RootStackParamList } from '@/routes/navigationTypes';

import { styles } from './styles';
// add o props
type Props = NativeStackScreenProps<
  RootStackParamList,
  "Details"
>;

export function Details({ navigation, route, }: Props) {

  const {
    productId,
    name,
    description,
    price,
  } = route.params;

  function handleGoBack() {
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.label}>
          Produto
        </Text>

        <Text style={styles.value}>
          {name}
        </Text>

        <Text style={styles.label}>
          Descrição
        </Text>

        <Text style={styles.value}>
          {description}
        </Text>

        <Text style={styles.label}>
          Código
        </Text>

        <Text style={styles.value}>
          {productId}
        </Text>

        <Text style={styles.label}>
          Preço
        </Text>

        <Text style={styles.price}>
          {price.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </Text>

        <Button
          title="Voltar"
          onPress={handleGoBack}
        />
      </View>
    </View>
  );
}