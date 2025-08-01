import React, { useState, useEffect } from 'react';

const App = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const token = queryParams.get('token');
    const emailFromUrl = queryParams.get('email');

    if (token && emailFromUrl) {
      setIsVerifying(true);
      verifyEmail(token, emailFromUrl);
    }
  }, []);

  const verifyEmail = async (token, emailFromUrl) => {
    try {
      const response = await fetch(`/api/verify-email?token=${token}&email=${emailFromUrl}`);
      const data = await response.json();
      if (response.ok) {
        setMessage(data.message);
      } else {
        setMessage(data.error || 'Email verification failed.');
      }
    } catch (error) {
      setMessage('An error occurred during verification. Please try again.');
      console.error('Error verifying email:', error);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleSendVerificationEmail = async () => {
    setLoading(true);
    setMessage('');
    try {
      const response = await fetch('/api/send-verification-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (response.ok) {
        setMessage(data.message);
      } else {
        setMessage(data.error || 'Failed to send verification email.');
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.');
      console.error('Error sending verification email:', error);
    } finally {
      setLoading(false);
    }
  };

  if (isVerifying) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#f0f0f0' }}>
        <h1>Verifying your email...</h1>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#f0f0f0' }}>
      <h1>Email Verification</h1>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: '10px', margin: '10px', width: '300px' }}
      />
      <button
        onClick={handleSendVerificationEmail}
        disabled={loading}
        style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
      >
        {loading ? 'Sending...' : 'Send Verification Email'}
      </button>
      {message && <p style={{ marginTop: '20px', color: message.includes('Failed') || message.includes('error') ? 'red' : 'green' }}>{message}</p>}
    </div>
  );
};

export default App;