import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo } from '../screens/HomeScreen';

const STORAGE_KEY = 'TODOS';

export async function getTodos(): Promise<Todo[]> {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
}

export async function saveTodos(todos: Todo[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
