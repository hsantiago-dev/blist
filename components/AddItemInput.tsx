import { useApp } from '@/contexts/AppContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './ui/ThemedText';
import { ThemedView } from './ui/ThemedView';

export function AddItemInput() {
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const { dispatch } = useApp();
  

  const handleAddItem = () => {
    if (!itemName.trim()) {
      Alert.alert('Erro', 'Por favor, digite o nome do item');
      return;
    }

    const newItem = {
      name: itemName.trim(),
      quantity: parseInt(quantity) || 1,
      isCompleted: false,
    };

    dispatch({ type: 'ADD_ITEM', payload: newItem });
    
    // Limpar campos
    setItemName('');
    setQuantity('1');
  };

  const handleSubmit = () => {
    handleAddItem();
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Digite o nome do item..."
          placeholderTextColor="#ffffff"
          value={itemName}
          onChangeText={setItemName}
          onSubmitEditing={handleSubmit}
          returnKeyType="done"
          autoFocus
        />
        
        <View style={styles.quantityContainer}>
          <TextInput
            style={styles.quantityInput}
            placeholder="1"
            placeholderTextColor="#ffffff"
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="numeric"
            maxLength={3}
          />
        </View>
      </View>
      
      <TouchableOpacity style={styles.addButton} onPress={handleAddItem}>
        <Ionicons name="add" size={24} color="#FFF" />
        <ThemedText style={styles.addButtonText}>Adicionar</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  textInput: {
    flex: 1,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#FFF',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  quantityContainer: {
    marginLeft: 12,
  },
  quantityInput: {
    width: 60,
    height: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff987c',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  addButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
}); 