import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxHeight: 40,
  },
  content: {
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  chipAtivo: {
    backgroundColor: '#2C46B1',
    borderColor: '#2C46B1',
  },
  chipTexto: {
    fontSize: 14,
    fontWeight: '600',
    color: '#60646C',
  },
  chipTextoAtivo: {
    color: '#FFFFFF',
  },
});