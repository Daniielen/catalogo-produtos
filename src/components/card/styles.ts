import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#202124",
  },
  description: {
    fontSize: 16,
    color: "#60646C",
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2C46B1",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#F1F3F8",
  },
  detailsButton: {
    backgroundColor: "#2C46B1",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 6,
  },
  detailsText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
  crudActions: {
    flexDirection: "row",
    gap: 16,
  },
  editText: {
    color: "#2C46B1",
    fontWeight: "600",
    fontSize: 14,
  },
  deleteText: {
    color: "#DC2626",
    fontWeight: "600",
    fontSize: 14,
  },
});