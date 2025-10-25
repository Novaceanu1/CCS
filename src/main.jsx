import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // dacă ai nevoie de stiluri globale

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
