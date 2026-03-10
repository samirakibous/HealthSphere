import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function WorkoutDetailsScreen() {
  const params = useLocalSearchParams();
  const workout = params.workout ? JSON.parse(params.workout as string) : null;

  if (!workout) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Aucune séance sélectionnée.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Détail de la séance</Text>
      <Text style={styles.label}>Type d'activité :</Text>
      <Text style={styles.value}>{workout.type}</Text>
      <Text style={styles.label}>Durée :</Text>
      <Text style={styles.value}>{workout.duration} min</Text>
      <Text style={styles.label}>Intensité :</Text>
      <Text style={styles.value}>{workout.intensity}</Text>
      <Text style={styles.label}>Date :</Text>
      <Text style={styles.value}>{workout.date}</Text>
      {workout.notes ? (
        <>
          <Text style={styles.label}>Notes :</Text>
          <Text style={styles.value}>{workout.notes}</Text>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 8,
  },
  value: {
    marginLeft: 8,
    fontSize: 16,
  },
});