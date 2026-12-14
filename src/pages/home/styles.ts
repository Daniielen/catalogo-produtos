import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F3F8',
    alignItems: 'center',
    // justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
  /* Comentado pois esses estilos pertencem ao componente Card e à página Details
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#202124',
  },
  description: {
    fontSize: 16,
    color: '#60646C',
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2C46B1',
  },
  */

  form: {
    width: '100%',
    gap: 10,
  },

  filtros: {
    width: '100%',
    gap: 10,
  },
});