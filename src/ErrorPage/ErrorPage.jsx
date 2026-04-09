import React from 'react';
import { Link, Links } from 'react-router';
// import { Link } from 'react-router-dom';

const ErrorPage = () => {
    return (
        <div style={styles.container}>
            <h1 style={styles.title}>404</h1>
            <p style={styles.text}>Oops! Page not found.</p>
            
            <Link to='/'>
            <button style={styles.button}>Go Home</button>
            </Link>
        </div>
    );
};

const styles = {
    container: {
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f9fa'
    },
    title: {
        fontSize: '80px',
        margin: '0',
        color: '#ff4d4f'
    },
    text: {
        fontSize: '20px',
        marginBottom: '20px'
    },
    button: {
        padding: '10px 20px',
        backgroundColor: '#1890ff',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    }
};

export default ErrorPage;