import { useLocalSearchParams } from "expo-router";
import WorkoutDetailsScreen from "../screens/WorkoutDetailsScreen";

export default function WorkoutDetails() {
  const params = useLocalSearchParams();
  return <WorkoutDetailsScreen route={{ params }} />;
}
