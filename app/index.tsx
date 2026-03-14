// Location: /app/index.tsx
import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView } from 'react-native';

// Import from the local _components folder
import TaskForm from '../_components/TaskForm';
import TaskCard from '../_components/TaskCard';

// Import the type from the root folder (one level up)
import { Task } from '../type'; 

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (text: string) => {
    const newTask: Task = { id: Date.now().toString(), text, completed: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>My Tasks</Text>
        
        <TaskForm onAddTask={addTask} />

        <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
          {tasks.map(item => (
            <TaskCard 
              key={item.id} 
              task={item} 
              onToggle={toggleTask} 
              onDelete={deleteTask} 
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f8f9fa' },
  container: { flex: 1, padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#1a1a1a', textAlign: 'center' },
  listContainer: { paddingBottom: 20 }
});