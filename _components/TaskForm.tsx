// Location: /app/_components/TaskForm.tsx
import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

interface Props {
  onAddTask: (text: string) => void;
}

export default function TaskForm({ onAddTask }: Props) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim()) {
      onAddTask(text);
      setText('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput 
        style={styles.input} 
        placeholder="Add a new task..." 
        value={text}
        onChangeText={setText}
      />
      <Button title="Add" onPress={handleAdd} color="#2196F3" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 20, paddingHorizontal: 10 },
  input: { flex: 1, borderBottomWidth: 1, marginRight: 10, padding: 8, borderColor: '#ccc' }
});