import { ShoppingItem, ShoppingList } from '@/types';
import React, { createContext, ReactNode, useContext, useReducer } from 'react';

// Função simples para gerar IDs únicos
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

type AppAction =
  | { type: 'ADD_ITEM'; payload: Omit<ShoppingItem, 'id' | 'addedAt'> }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'TOGGLE_ITEM'; payload: string }
  | { type: 'CLEAR_LIST' };

interface AppState {
  currentList: ShoppingList;
}

const initialState: AppState = {
  currentList: {
    id: generateId(),
    name: 'Mercado',
    items: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_ITEM':
      const newItem: ShoppingItem = {
        id: generateId(),
        ...action.payload,
        addedAt: new Date(),
      };
      return {
        ...state,
        currentList: {
          ...state.currentList,
          items: [...state.currentList.items, newItem],
          updatedAt: new Date(),
        },
      };
    
    case 'REMOVE_ITEM':
      return {
        ...state,
        currentList: {
          ...state.currentList,
          items: state.currentList.items.filter(item => item.id !== action.payload),
          updatedAt: new Date(),
        },
      };
    
    case 'TOGGLE_ITEM':
      return {
        ...state,
        currentList: {
          ...state.currentList,
          items: state.currentList.items.map(item =>
            item.id === action.payload
              ? { ...item, isCompleted: !item.isCompleted }
              : item
          ),
          updatedAt: new Date(),
        },
      };
    
    case 'CLEAR_LIST':
      return {
        ...state,
        currentList: {
          ...state.currentList,
          items: [],
          updatedAt: new Date(),
        },
      };
    
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp deve ser usado dentro de um AppProvider');
  }
  return context;
} 