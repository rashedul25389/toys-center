import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider, ScrollRestoration } from 'react-router-dom';
import Router from './routes/Router.jsx';
import AuthProvider from './provider/AuthProvider.jsx';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import CartProvider from './provider/CartProvider.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <HelmetProvider>
            <CartProvider>
                <AuthProvider>
                    <RouterProvider router={Router}>
                        <ScrollRestoration />
                    </RouterProvider>
                    <Toaster position="top-center" />
                </AuthProvider>
            </CartProvider>
        </HelmetProvider>
    </StrictMode>
);
