import { configureStore, createSlice } from '@reduxjs/toolkit';
const theme = createSlice({
  name: 'theme',
  initialState: { dark: localStorage.getItem('theme') === 'dark' },
  reducers: { toggle: (s) => { s.dark = !s.dark; } },
});
export const { toggle } = theme.actions;
export const store = configureStore({ reducer: { theme: theme.reducer } });
