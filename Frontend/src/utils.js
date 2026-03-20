import { toast } from "react-toastify";

export const handleSuccess = (msg) => {
    toast.success(msg, {
        position: "top-right",
        autoClose: 5000, // Optional: Duration to show the toast
        hideProgressBar: false, // Optional: Show or hide the progress bar
        closeOnClick: true, // Optional: Close on click
        pauseOnHover: true, // Optional: Pause on hover
        draggable: true, // Optional: Allow dragging
    });
};

export const handleError = (msg) => {
    toast.error(msg, {
        position: "top-right",
        autoClose: 5000, // Optional: Duration to show the toast
        hideProgressBar: false, // Optional: Show or hide the progress bar
        closeOnClick: true, // Optional: Close on click
        pauseOnHover: true, // Optional: Pause on hover
        draggable: true, // Optional: Allow dragging
    });
};

import axios from 'axios';

// Create axios instance with base URL and automatic token handling
export const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

// Request interceptor to add token to all requests
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);
