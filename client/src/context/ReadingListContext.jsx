import { createContext, useContext, useEffect, useReducer } from 'react';

const ReadingListContext = createContext(null);

const STORAGE_KEY = 'library_reading_list';

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const exists = state.some((item) => item.id === action.payload.id);
      if (exists) return state;
      return [...state, action.payload];
    }
    case 'REMOVE_BOOK':
      return state.filter((item) => item.id !== action.payload);
    case 'CLEAR_LIST':
      return [];
    case 'MERGE_LIST': {
      const merged = [...state];
      for (const book of action.payload) {
        if (!merged.some((item) => item.id === book.id)) {
          merged.push(book);
        }
      }
      return merged;
    }
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [items, dispatch] = useReducer(readingListReducer, [], loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addBook = (book) => dispatch({ type: 'ADD_BOOK', payload: book });
  const removeBook = (bookId) => dispatch({ type: 'REMOVE_BOOK', payload: bookId });
  const clearList = () => dispatch({ type: 'CLEAR_LIST' });
  const mergeList = (books) => dispatch({ type: 'MERGE_LIST', payload: books });

  return (
    <ReadingListContext.Provider
      value={{
        items,
        count: items.length,
        addBook,
        removeBook,
        clearList,
        mergeList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);
  if (!context) {
    throw new Error('useReadingList must be used within a ReadingListProvider');
  }
  return context;
}