import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  snackbar: { open: boolean; message: string; severity: 'success' | 'error' | 'info' };
}

const initialState: UiState = {
  snackbar: { open: false, message: '', severity: 'info' },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showSnackbar: (
      state,
      action: PayloadAction<{ message: string; severity: 'success' | 'error' | 'info' }>
    ) => {
      state.snackbar = { open: true, ...action.payload };
    },
    hideSnackbar: (state) => {
      state.snackbar.open = false;
    },
  },
});

export const { showSnackbar, hideSnackbar } = uiSlice.actions;
export default uiSlice.reducer;
