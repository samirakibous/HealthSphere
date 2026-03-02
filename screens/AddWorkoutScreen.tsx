import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useWorkout } from '../context/WorkoutContext';

export default function AddWorkoutScreen() {
  const { addWorkout } = useWorkout();
  const router = useRouter();

  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [intensity, setIntensity] = useState<'faible' | 'moyenne' | 'élevée'>('faible');
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  const handleAdd = () => {
    if (!type || !duration || !date) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    const newWorkout = {
      id: Date.now().toString(),
      type,
      duration: Number(duration),
      intensity,
      date,
      notes,
    };
    addWorkout(newWorkout);
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Ajouter une séance</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Text>Type d'activité *</Text>
      <TextInput
        style={styles.input}
        placeholder="Course, vélo, musculation..."
        value={type}
        onChangeText={setType}
      />
      <Text>Durée (minutes) *</Text>
      <TextInput
        style={styles.input}
        placeholder="Durée"
        value={duration}
        onChangeText={setDuration}
        keyboardType="numeric"
      />
      <Text>Intensité *</Text>
      <View style={styles.intensityContainer}>
        {(['faible', 'moyenne', 'élevée'] as const).map(val => (
          <TouchableOpacity
            key={val}
            style={[styles.intensityButton, intensity === val && styles.intensitySelected]}
            onPress={() => setIntensity(val)}
          >
            <Text style={intensity === val ? { color: '#fff' } : {}}>{val}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text>Date *</Text>
      <TextInput
        style={styles.input}
        placeholder="YYYY-MM-DD"
        value={date}
        onChangeText={setDate}
      />
      <Text>Notes</Text>
      <TextInput
        style={styles.input}
        placeholder="Notes (facultatif)"
        value={notes}
        onChangeText={setNotes}
      />
      <Button title="Ajouter" onPress={handleAdd} />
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 8,
    marginBottom: 12,
  },
  error: {
    color: 'red',
    marginBottom: 8,
  },
  intensityContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  intensityButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#f2f2f2',
  },
  intensitySelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
});