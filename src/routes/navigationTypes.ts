export type RootStackParamList = {
  Home: undefined;
  Details: {
    productId: string;
    name: string;
    description: string;
    price: number;
    category: string;
  };
};