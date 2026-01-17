import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Todo } from '../screens/HomeScreen';

interface Props {
  todo: Todo;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

export default function TodoItem({ todo, toggleTodo, deleteTodo }: Props) {
  return (
    <View style={styles.container}>
      <Text style={{ textDecorationLine: todo.done ? 'line-through' : 'none' }}>
        {todo.text}
      </Text>
      <Button title={todo.done ? "Undo" : "Done"} onPress={() => toggleTodo(todo.id)} />
      <Button title="Delete" onPress={() => deleteTodo(todo.id)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }
});
