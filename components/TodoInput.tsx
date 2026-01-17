import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

interface Props { addTodo: (text: string) => void; }

export default function TodoInput({ addTodo }: Props) {
  const [text, setText] = useState('');

  const submit = () => {
    if (!text.trim()) return;
    addTodo(text);
    setText('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="New task"
        value={text}
        onChangeText={setText}
        style={styles.input}
      />
      <Button title="Add" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 10 },
  input: { flex: 1, borderWidth: 1, padding: 8, marginRight: 10 }
});
