import { useApp } from '@/contexts/AppContext';
import { ShoppingItem as ShoppingItemType } from '@/types';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText } from './ui/ThemedText';
import { ThemedView } from './ui/ThemedView';

interface ShoppingItemProps {
  item: ShoppingItemType;
}

export function ShoppingItem({ item }: ShoppingItemProps) {
  const { dispatch } = useApp();

  const handleToggle = () => {
    dispatch({ type: 'TOGGLE_ITEM', payload: item.id });
  };

  const handleRemove = () => {
    Alert.alert(
      'Remover Item',
      `Deseja remover "${item.name}" da lista?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => dispatch({ type: 'REMOVE_ITEM', payload: item.id }),
        },
      ]
    );
  };

  return (
    <ThemedView style={[styles.container, item.isCompleted && styles.completed]}>
      <TouchableOpacity style={styles.checkbox} onPress={handleToggle}>
        <Ionicons
          name={item.isCompleted ? 'checkmark-circle' : 'ellipse-outline'}
          size={24}
          color={item.isCompleted ? '#ff987c' : '#ffffff'}
        />
      </TouchableOpacity>
      
      <View style={styles.content}>
        <ThemedText
          style={[
            styles.itemName,
            item.isCompleted && styles.completedText,
          ]}
        >
          {item.name}
        </ThemedText>
        
        <ThemedText type='body' style={styles.quantity}>
          Quantidade: {item.quantity}
        </ThemedText>
      </View>
      
      <TouchableOpacity style={styles.removeButton} onPress={handleRemove}>
        <Ionicons name="trash-outline" size={20} color="#e17f90" />
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  completed: {
    opacity: 0.6,
    backgroundColor: 'rgba(255, 152, 124, 0.1)',
  },
  checkbox: {
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    fontFamily: 'IBMPlexSans-Bold',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#ffffff',
    opacity: 0.7,
  },
  quantity: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
  },
  removeButton: {
    padding: 8,
  },
}); 