import React, { useState } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, Text, FlatList, Keyboard, Alert, ScrollView } from 'react-native';

export default function App() {
  const [taskItems, setTaskItems] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const handleAddTask = () => {
    if (inputValue.trim() === '') {
      Alert.alert('Error', 'Please enter a task');
      return;
    }
    
    const newTaskItem = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      done: false
    };
    
    setTaskItems([...taskItems, newTaskItem]);
    setInputValue('');
    Keyboard.dismiss();
  };

  const handleToggleTask = (id) => {
    setTaskItems(taskItems.map(item => 
      item.id === id ? { ...item, done: !item.done } : item
    ));
  };

  const handleDeleteTask = (id) => {
    setTaskItems(taskItems.filter(item => item.id !== id));
  };

  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      <TouchableOpacity style={styles.taskContent} onPress={() => handleToggleTask(item.id)}>
        <Text style={[styles.checkbox, item.done && styles.checked]}>
          {item.done ? '✓' : '○'}
        </Text>
        <Text style={[styles.taskText, item.done && styles.taskTextDone]}>
          {item.text}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.deleteButton} onPress={() => handleDeleteTask(item.id)}>
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Volunteer Task Tracker</Text>
      
      <View style={styles.inputContainer}>
        <TextInput style={styles.input} placeholder="Enter a new task..."
          value={inputValue} onChangeText={setInputValue}
          onSubmitEditing={handleAddTask}
        />

        <TouchableOpacity style={styles.addButton} onPress={handleAddTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {taskItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No tasks yet. Add a task to get started!</Text>
        </View>
      ) : (
        <FlatList
          data={taskItems}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          style={styles.taskList}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#000',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    backgroundColor: '#fff',
    marginRight: 10,
  },
  addButton: {
    backgroundColor: 'blue',
    borderRadius: 5,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 60,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  taskList: {
    flex: 1,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 5,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  taskContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    fontSize: 20,
    marginRight: 12,
    color: '#555',
  },
  checked: {
    color: 'green',
    fontWeight: 'bold'
  },
  taskText: {
    fontSize: 16,
    flex: 1,
    color: '#000',
    fontWeight: 'bold'
  },
  taskTextDone: {
    textDecorationLine: 'line-through',
    color: '#888',
    fontWeight: 'bold'
  },
  deleteButton: {
    padding: 8,
    marginLeft: 10,
  },
  deleteText: {
    fontSize: 18,
    color: 'red',
    fontWeight: 'bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  },
});