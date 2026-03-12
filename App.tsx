import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

type Goal = {
  id: string;
  title: string;
  completed: boolean;
};

export default function App() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [newGoalText, setNewGoalText] = useState("");
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  const handleAddGoal = () => {
    const title = newGoalText.trim();
    if (!title) {
      return;
    }

    setGoals((currentGoals) => [
      ...currentGoals,
      { id: `${Date.now()}-${Math.random()}`, title, completed: false },
    ]);
    setNewGoalText("");
  };

  const handleDeleteGoal = (id: string) => {
    setGoals((currentGoals) => currentGoals.filter((goal) => goal.id !== id));
    if (editingGoalId === id) {
      setEditingGoalId(null);
      setEditingText("");
    }
  };

  const handleToggleDone = (id: string) => {
    setGoals((currentGoals) =>
      currentGoals.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal,
      ),
    );
  };

  const handleStartEdit = (goal: Goal) => {
    setEditingGoalId(goal.id);
    setEditingText(goal.title);
  };

  const handleSaveEdit = (id: string) => {
    const title = editingText.trim();
    if (!title) {
      return;
    }

    setGoals((currentGoals) =>
      currentGoals.map((goal) => (goal.id === id ? { ...goal, title } : goal)),
    );
    setEditingGoalId(null);
    setEditingText("");
  };

  const handleCancelEdit = () => {
    setEditingGoalId(null);
    setEditingText("");
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
          <Text style={styles.title}>Goal Manager App</Text>

          <View style={styles.createRow}>
            <TextInput
              placeholder="Enter a goal"
              value={newGoalText}
              onChangeText={setNewGoalText}
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={handleAddGoal}
            />
            <Pressable style={styles.actionButton} onPress={handleAddGoal}>
              <Text>Add</Text>
            </Pressable>
          </View>

          <FlatList
            data={goals}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={<Text>No goals yet. Add your first goal.</Text>}
            renderItem={({ item }) => {
              const isEditing = editingGoalId === item.id;

              return (
                <View style={styles.goalCard}>
                  {isEditing ? (
                    <TextInput
                      value={editingText}
                      onChangeText={setEditingText}
                      style={styles.input}
                      autoFocus
                      returnKeyType="done"
                      onSubmitEditing={() => handleSaveEdit(item.id)}
                    />
                  ) : (
                    <Text
                      style={[
                        styles.goalText,
                        item.completed && styles.completedText,
                      ]}
                    >
                      {item.title}
                    </Text>
                  )}

                  <View style={styles.actionsRow}>
                    <Pressable
                      style={styles.actionButton}
                      onPress={() => handleToggleDone(item.id)}
                    >
                      <Text>{item.completed ? "Undo" : "Done"}</Text>
                    </Pressable>

                    {isEditing ? (
                      <>
                        <Pressable
                          style={styles.actionButton}
                          onPress={() => handleSaveEdit(item.id)}
                        >
                          <Text>Save</Text>
                        </Pressable>
                        <Pressable
                          style={styles.actionButton}
                          onPress={handleCancelEdit}
                        >
                          <Text>Cancel</Text>
                        </Pressable>
                      </>
                    ) : (
                      <Pressable
                        style={styles.actionButton}
                        onPress={() => handleStartEdit(item)}
                      >
                        <Text>Edit</Text>
                      </Pressable>
                    )}

                    <Pressable
                      style={styles.actionButton}
                      onPress={() => handleDeleteGoal(item.id)}
                    >
                      <Text>Delete</Text>
                    </Pressable>
                  </View>
                </View>
              );
            }}
          />
          <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 16,
  },
  createRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  listContainer: {
    gap: 6,
    paddingBottom: 20,
  },
  goalCard: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    gap: 10,
  },
  goalText: {
    fontSize: 16,
  },
  completedText: {
    textDecorationLine: "line-through",
  },
  actionsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  actionButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
});
