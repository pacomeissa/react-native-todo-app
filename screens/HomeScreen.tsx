import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';
import { getTodos, saveTodos } from '../storage/storage';

export interface Todo {
  id: string;
  text: string;
  done: boolean;
}

export default function HomeScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    getTodos().then(setTodos);
  }, []);

  const addTodo = (text: string) => {
    const newTodo: Todo = { id: Date.now().toString(), text, done: false };
    const updated = [...todos, newTodo];
    setTodos(updated);
    saveTodos(updated);
  };

  const toggleTodo = (id: string) => {
    const updated = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
    setTodos(updated);
    saveTodos(updated);
  };

  const deleteTodo = (id: string) => {
    const updated = todos.filter(t => t.id !== id);
    setTodos(updated);
    saveTodos(updated);
  };

  return (
    <View style={styles.container}>
      <TodoInput addTodo={addTodo} />
      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TodoItem todo={item} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 }
});
