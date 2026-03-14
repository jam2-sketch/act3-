// Location: /app/_components/TaskCard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { Task } from '../type';

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onToggle, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={() => onToggle(task.id)} style={styles.taskTextContainer}>
        <Text style={[styles.text, task.completed && styles.completedText]}>
          {task.completed ? "✅ " : "⭕ "} {task.text}
        </Text>
      </TouchableOpacity>
      <Button title="Remove" color="#FF5252" onPress={() => onDelete(task.id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 15, 
    backgroundColor: '#fff', 
    marginBottom: 10,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  taskTextContainer: { flex: 1 },
  text: { fontSize: 16, color: '#333' },
  completedText: { textDecorationLine: 'line-through', color: '#aaa' }
});