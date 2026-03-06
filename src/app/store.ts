import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
// import booksReducer from '../features/books/booksSlice';
// import borrowingReducer from '../features/borrowing/borrowingSlice';
// import uiReducer from '../features/ui/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // books: booksReducer,
    // borrowing: borrowingReducer,
    // ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
