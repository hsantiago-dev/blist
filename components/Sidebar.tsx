import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Animated, Dimensions, StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedText } from './ui/ThemedText';
import { ThemedView } from './ui/ThemedView';

const { width: screenWidth } = Dimensions.get('window');
const SIDEBAR_WIDTH = screenWidth * 0.8;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: string) => void;
  currentScreen: string;
}

export function Sidebar({ isOpen, onClose, onNavigate, currentScreen }: SidebarProps) {
  const translateX = React.useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;

  React.useEffect(() => {
    Animated.timing(translateX, {
      toValue: isOpen ? 0 : -SIDEBAR_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isOpen]);

  const menuItems = [
    { id: 'list', title: 'Lista de Compras', icon: 'list', screen: 'index' },
    { id: 'help', title: 'Ajuda', icon: 'help-circle', screen: 'explore' },
  ];

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {/* Overlay */}
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      />

      {/* Sidebar */}
      <Animated.View
        style={[
          styles.sidebar,
          {
            transform: [{ translateX }],
          },
        ]}
      >
        <ThemedView style={styles.header}>
          <Ionicons name="list" size={32} color="#ff987c" />
          <ThemedText type="title" style={styles.title}>
            BList
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.menu}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                currentScreen === item.screen && styles.activeMenuItem,
              ]}
              onPress={() => {
                onNavigate(item.screen);
                onClose();
              }}
            >
              <Ionicons
                name={item.icon as any}
                size={24}
                color={currentScreen === item.screen ? '#ff987c' : '#ffffff'}
              />
              <ThemedText
                style={[
                  styles.menuText,
                  currentScreen === item.screen && styles.activeMenuText,
                ]}
              >
                {item.title}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ThemedView>

        <ThemedView style={styles.footer}>
          <ThemedText style={styles.version}>Versão 1.0.0</ThemedText>
        </ThemedView>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 999,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SIDEBAR_WIDTH,
    height: '100%',
    backgroundColor: '#2f4858',
    zIndex: 1000,
    borderRightWidth: 1,
    borderRightColor: 'rgba(255, 255, 255, 0.1)',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  title: {
    marginTop: 12,
    color: '#ff987c',
  },
  menu: {
    flex: 1,
    paddingTop: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 12,
  },
  activeMenuItem: {
    backgroundColor: 'rgba(255, 152, 124, 0.1)',
  },
  menuText: {
    marginLeft: 16,
    fontSize: 16,
    color: '#ffffff',
  },
  activeMenuText: {
    color: '#ff987c',
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  version: {
    textAlign: 'center',
    color: '#ffffff',
    opacity: 0.6,
    fontSize: 12,
  },
}); 