import { Pressable, Text } from 'react-native';
import { styles } from '@/components/button/styles';

interface ButtonProps {
  title: string;
  onPress: () => void;
  isEditing?: boolean;
}

export function Button({ title, onPress, isEditing = false }: ButtonProps) {
  return (
    <Pressable
      style={[styles.button, isEditing && styles.buttonEdicao]}
      onPress={onPress}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}