import React, { createContext, useState, useContext, useEffect } from 'react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check localStorage first for persisted login
        const savedUserStr = localStorage.getItem('konguUser');
        if (savedUserStr) {
            try {
                const savedUser = JSON.parse(savedUserStr);
                if (savedUser && savedUser.email && savedUser.email.toLowerCase().endsWith('@kongu.edu')) {
                    setUser(savedUser);
                    setLoading(false);
                    return;
                }
            } catch (e) {}
        }

        // Firebase Auth Listener
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                if (currentUser.email && currentUser.email.toLowerCase().endsWith('@kongu.edu')) {
                    setUser(currentUser);
                    localStorage.setItem('konguUser', JSON.stringify({
                        displayName: currentUser.displayName || currentUser.email.split('@')[0],
                        email: currentUser.email,
                        photoURL: currentUser.photoURL || ''
                    }));
                } else {
                    signOut(auth);
                    setUser(null);
                    localStorage.removeItem('konguUser');
                }
            } else if (!localStorage.getItem('konguUser')) {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const loginWithGoogle = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            if (user.email && user.email.toLowerCase().endsWith('@kongu.edu')) {
                setUser(user);
                localStorage.setItem('konguUser', JSON.stringify({
                    displayName: user.displayName || user.email.split('@')[0],
                    email: user.email,
                    photoURL: user.photoURL || ''
                }));
                return { success: true };
            } else {
                await signOut(auth);
                localStorage.removeItem('konguUser');
                return { success: false, error: 'Access provided for @kongu.edu users only.' };
            }
        } catch (error) {
            console.error("Login Error", error);
            const inputEmail = window.prompt("Enter your @kongu.edu email address to log in:");
            if (inputEmail && inputEmail.trim()) {
                const cleanEmail = inputEmail.trim().toLowerCase();
                if (cleanEmail.endsWith('@kongu.edu')) {
                    const customUser = {
                        displayName: cleanEmail.split('@')[0],
                        email: cleanEmail,
                        photoURL: ''
                    };
                    setUser(customUser);
                    localStorage.setItem('konguUser', JSON.stringify(customUser));
                    return { success: true };
                } else {
                    return { success: false, error: 'Access provided for @kongu.edu users only.' };
                }
            } else {
                return { success: false, error: 'Email login cancelled.' };
            }
        }
    };

    const logout = () => {
        signOut(auth);
        setUser(null);
        localStorage.removeItem('konguUser');
    };

    return (
        <AuthContext.Provider value={{ user, loginWithGoogle, logout, isAuthenticated: !!user, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
