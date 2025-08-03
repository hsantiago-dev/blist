import { AddItemInput } from '@/components/AddItemInput';
import { FloatingButton } from '@/components/FloatingButton';
import { ShoppingItem } from '@/components/ShoppingItem';
import { ThemedText } from '@/components/ui/ThemedText';
import { ThemedView } from '@/components/ui/ThemedView';
import { useApp } from '@/contexts/AppContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Alert, Keyboard, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const { state, dispatch } = useApp();
  const [ keyboardHeight, setKeyboardHeight ] = useState(0);
  const [ isAddInputOpen, setIsAddInputOpen ] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      (e) => {
        setKeyboardHeight(e.endCoordinates.height);
      }
    );

    const keyboardDidHideListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        setKeyboardHeight(0);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  useEffect(() => {
    if (keyboardHeight == 0) {
      setIsAddInputOpen(false);
    }
  }, [keyboardHeight]);

  const handleClearList = () => {
    Alert.alert(
      'Limpar Lista',
      'Deseja limpar todos os itens da lista?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: () => dispatch({ type: 'CLEAR_LIST' }),
        },
      ]
    );
  };

  const completedItems = state.currentList.items.filter(item => item.isCompleted);
  const pendingItems = state.currentList.items.filter(item => !item.isCompleted);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ThemedView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type='title' style={styles.title}>
            {state.currentList.name}
          </ThemedText>

          {/* <TouchableOpacity style={styles.clearButton} onPress={handleClearList}>
            <Ionicons name="trash-outline" size={20} color="#e17f90" />
          </TouchableOpacity> */}
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statNumber}>{pendingItems.length}</ThemedText>
              <ThemedText type='body' style={styles.statLabel}>Pendentes</ThemedText>
            </View>
          </View>
          <View style={styles.stats}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statNumberComplete}>{completedItems.length}</ThemedText>
              <ThemedText type='body' style={styles.statLabel}>Concluídos</ThemedText>
            </View>
          </View>
        </View>

        {/* Lista de itens */}
        <ScrollView style={styles.itemsContainer} showsVerticalScrollIndicator={false}>
          {state.currentList.items.length === 0 ? (
            <ThemedView style={styles.emptyState}>
              <Ionicons name="list-outline" size={64} color="#ffffff" />
              <ThemedText style={styles.emptyText}>
                Sua lista está vazia
              </ThemedText>
            </ThemedView>
          ) : (
            <>
              {/* Itens pendentes */}
              {pendingItems.length > 0 && (
                <View style={styles.section}>
                  <ThemedText type="body" style={styles.sectionTitle}>
                    Pendentes ({pendingItems.length})
                  </ThemedText>
                  {pendingItems.map(item => (
                    <ShoppingItem key={item.id} item={item} />
                  ))}
                </View>
              )}

              {/* Itens concluídos */}
              {completedItems.length > 0 && (
                <View style={styles.section}>
                  <ThemedText type="body" style={styles.sectionTitle}>
                    Concluídos ({completedItems.length})
                  </ThemedText>
                  {completedItems.map(item => (
                    <ShoppingItem key={item.id} item={item} />
                  ))}
                </View>
              )}
            </>
          )}
        </ScrollView>
        {/* Input para adicionar itens */}
        { isAddInputOpen && (
          <View style={{ marginBottom: keyboardHeight, backgroundColor: 'transparent' }}>
            <AddItemInput />
          </View>
        )}
      </ThemedView>
      <FloatingButton addPress={() => setIsAddInputOpen(true)} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#2f4858',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  title: {
    flex: 1,
  },
  clearButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    paddingVertical: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginHorizontal: 2,
    borderRadius: 12,
    marginBottom: 12,
  },
  statItem: {
    alignItems: 'center',
    marginHorizontal: 6,
  },
  statNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff987c',
  },
  statNumberComplete: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00b294',
  },
  statLabel: {
    fontSize: 9,
    color: '#ffffff',
    marginTop: 4,
    opacity: 0.8,
  },
  itemsContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 10,
    color: '#ffffff',
    opacity: 0.6,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ffffff',
    textAlign: 'center',
    opacity: 0.8,
  },
});
