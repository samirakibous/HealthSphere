import { useWorkout } from '../context/WorkoutContext';
import { Button, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen({ navigation }: any) {
  const { workouts, loading, error, deleteWorkout } = useWorkout();

  // Affichage d'une séance (FlatList)
  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.push({
        pathname: "/workout-details",
        params: { workout: JSON.stringify(item) }
      })}
    >
      <View>
        <Text style={styles.title}>{item.type} ({item.intensity})</Text>
        <Text>Durée: {item.duration} min</Text>
        <Text>Date: {item.date}</Text>
        {item.notes ? <Text>Notes: {item.notes}</Text> : null}
      </View>
      <Button title="Supprimer" onPress={() => deleteWorkout(item.id)} />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Chargement des séances...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mes séances</Text>
      {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}
      <Button
        title="Ajouter une séance"
        onPress={() => navigation.navigate("add-workout")}
      />
      <FlatList
        data={workouts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text>Aucune séance enregistrée.</Text>}
      />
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
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});