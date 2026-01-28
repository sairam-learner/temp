import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

// Configure axios defaults
axios.defaults.withCredentials = true;

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [accessToken, setAccessToken] = useState(null);
    const [loading, setLoading] = useState(true);

    // Helper to silently refresh token
    const refreshAccessToken = async () => {
        try {
            console.log('Attempting to refresh token...');
            const response = await axios.get('http://localhost:5000/api/auth/refresh');
            console.log('Refresh success:', response.data);
            const { user, accessToken } = response.data;

            setUser(user);
            setAccessToken(accessToken);
            return accessToken;
        } catch (err) {
            const errorMsg = err.response?.data?.message || err.message;
            console.error('Refresh failed details:', {
                status: err.response?.status,
                message: errorMsg,
                data: err.response?.data
            });
            // If refresh fails, user is logged out
            setUser(null);
            setAccessToken(null);
            throw err;
        }
    };

    // 1. Check for valid session on Mount (Persist Login)
    useEffect(() => {
        const initAuth = async () => {
            try {
                await refreshAccessToken();
            } catch (e) {
                console.log("No active session");
            } finally {
                setLoading(false);
            }
        };
        initAuth();
    }, []);

    // 2. Setup Axios Interceptor for Silent Refresh
    useEffect(() => {
        const requestInterceptor = axios.interceptors.request.use(
            config => {
                if (!config.headers['Authorization'] && accessToken) {
                    config.headers['Authorization'] = `Bearer ${accessToken}`;
                }
                return config;
            },
            error => Promise.reject(error)
        );

        const responseInterceptor = axios.interceptors.response.use(
            response => response,
            async (error) => {
                const prevRequest = error.config;
                if (error.response?.status === 403 && !prevRequest?.sent) {
                    prevRequest.sent = true;
                    try {
                        const newAccessToken = await refreshAccessToken();
                        prevRequest.headers['Authorization'] = `Bearer ${newAccessToken}`;
                        return axios(prevRequest);
                    } catch (refreshError) {
                        return Promise.reject(refreshError);
                    }
                }
                return Promise.reject(error);
            }
        );

        return () => {
            axios.interceptors.request.eject(requestInterceptor);
            axios.interceptors.response.eject(responseInterceptor);
        }
    }, [accessToken]);

    // 3. Proactive Refresh (Timer)
    // Refresh token every 4 minutes (since expiry is 5m) to ensure it never dies while active
    useEffect(() => {
        if (!accessToken) return;

        const interval = setInterval(() => {
            refreshAccessToken().catch(err => console.log("Silent refresh failed", err));
        }, 4 * 60 * 1000); // 4 minutes

        return () => clearInterval(interval);
    }, [accessToken]);


    const login = (userData, token) => {
        setUser(userData);
        setAccessToken(token);
    };

    const logout = async () => {
        try {
            await axios.post('http://localhost:5000/api/auth/logout');
        } catch (e) {
            console.error(e);
        }
        setUser(null);
        setAccessToken(null);
    };

    return (
        <AuthContext.Provider value={{ user, accessToken, login, logout, refreshAccessToken, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
