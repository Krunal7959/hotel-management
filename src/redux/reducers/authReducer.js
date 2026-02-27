import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: JSON.parse(localStorage.getItem('user')) || null,
    isAuthenticated: !!localStorage.getItem('user'),
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action) => {
            const { username, password } = action.payload;
            // Mock authentication
            if (username === 'admin' && password === 'password123') {
                const user = { username, role: 'admin' };
                state.user = user;
                state.isAuthenticated = true;
                state.error = null;
                localStorage.setItem('user', JSON.stringify(user));
            } else {
                state.error = 'Invalid credentials';
            }
        },
        register: (state, action) => {
            const { username } = action.payload;
            // In this demo we simply accept any registration and log the user in
            const user = { username, role: 'user' };
            state.user = user;
            state.isAuthenticated = true;
            state.error = null;
            localStorage.setItem('user', JSON.stringify(user));
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem('user');
        }
    }
});

export const { login, logout, register } = authSlice.actions;
export default authSlice.reducer;
