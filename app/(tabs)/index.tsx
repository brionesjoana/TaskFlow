import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ToastAndroid,
  Platform,
} from 'react-native';
import { supabase } from '../../lib/supabase';

type Task = {
  id: string;
  title: string;
  completed: boolean;
  created_at?: string;
};

export default function Index() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);

  async function loadTasks() {
    const { data, error } = await supabase
      .from('Task')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.log('Load error:', error);
      if (Platform.OS === 'android') {
        ToastAndroid.show(error.message, ToastAndroid.SHORT);
      }
      return;
    }

    setTasks(data || []);
  }

  async function addTask() {
    if (!task.trim()) {
      if (Platform.OS === 'android') {
        ToastAndroid.show('Please enter a task.', ToastAndroid.SHORT);
      }
      return;
    }

    const { error } = await supabase
      .from('Task')
      .insert([
        {
          title: task,
          completed: false,
        },
      ]);

    if (error) {
      console.log('Insert error:', error);
      if (Platform.OS === 'android') {
        ToastAndroid.show(error.message, ToastAndroid.SHORT);
      }
      return;
    }

    setTask('');
    loadTasks();

    if (Platform.OS === 'android') {
      ToastAndroid.show('Task added successfully!', ToastAndroid.SHORT);
    }
  }

  async function toggleTask(item: Task) {
    const { error } = await supabase
      .from('Task')
      .update({ completed: !item.completed })
      .eq('id', item.id);

    if (error) {
      console.log('Update error:', error);
      if (Platform.OS === 'android') {
        ToastAndroid.show(error.message, ToastAndroid.SHORT);
      }
      return;
    }

    loadTasks();

    if (Platform.OS === 'android') {
      ToastAndroid.show(
        item.completed
          ? 'Task marked as incomplete.'
          : 'Task marked as completed.',
        ToastAndroid.SHORT
      );
    }
  }

  async function deleteTask(id: string) {
    const { error } = await supabase
      .from('Task')
      .delete()
      .eq('id', id);

    if (error) {
      console.log('Delete error:', error);
      if (Platform.OS === 'android') {
        ToastAndroid.show(error.message, ToastAndroid.SHORT);
      }
      return;
    }

    loadTasks();

    if (Platform.OS === 'android') {
      ToastAndroid.show('Task deleted successfully!', ToastAndroid.SHORT);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>TaskFlow</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter a task..."
          value={task}
          onChangeText={setTask}
          style={styles.input}
        />

        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks yet.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <TouchableOpacity
              style={styles.taskTextContainer}
              onPress={() => toggleTask(item)}
            >
              <Text
                style={[
                  styles.taskText,
                  item.completed && styles.completedTask,
                ]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteText}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1F2A44',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 50,
  },
  addButton: {
    backgroundColor: '#1F2A44',
    marginLeft: 10,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F8FA',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  taskTextContainer: {
    flex: 1,
  },
  taskText: {
    fontSize: 16,
  },
  completedTask: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  deleteText: {
    color: 'red',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 30,
    color: 'gray',
  },
});