import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // In a real app, maybe decode JWT to get user info or fetch /me
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            const token = localStorage.getItem('access_token');
            if (token) {
                try {
                    const response = await api.get('/auth/me/');
                    setUser({ ...response.data, isAuthenticated: true });
                } catch (error) {
                    console.error("Failed to fetch user", error);
                    // Optional: logout if token invalid
                }
            }
            setLoading(false);
        };
        fetchUser();
    }, []);

    const login = async (email, password) => {
        const response = await api.post('/auth/login/', { email, password });
        const { access, refresh } = response.data;
        localStorage.setItem('access_token', access);
        localStorage.setItem('refresh_token', refresh);

        // Fetch user details immediately after login
        const userResponse = await api.get('/auth/me/');
        setUser({ ...userResponse.data, isAuthenticated: true });
        return response.data;
    };

    const register = async (email, username, password, password_confirm) => {
        const response = await api.post('/auth/register/', {
            email,
            username,
            password,
            password_confirm
        });
        return response.data;
    };

    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setUser(null);
    };

    const refreshUser = async () => {
        try {
            const response = await api.get('/auth/me/');
            setUser({ ...response.data, isAuthenticated: true });
        } catch (error) {
            console.error("Failed to refresh user", error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading, refreshUser }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
