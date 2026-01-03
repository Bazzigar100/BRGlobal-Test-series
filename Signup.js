import React, { useState } from 'react';
import Captcha from '../components/Captcha';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaValid, setCaptchaValid] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Frontend strong password validation
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
      alert('Password must be at least 8 characters, include a number and an uppercase letter.');
      return;
    }
    if (!captchaValid) {
      alert('Please solve the captcha correctly.');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password })
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('token', data.token);
        alert('Signup successful!');
        window.location.href = '/dashboard';
      } else {
        alert(data.error || 'Signup failed');
      }
    } catch (err) {
      alert('Signup error');
    }
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <Captcha onValidate={setCaptchaValid} />
        <button type="submit">Sign Up</button>
      </form>
      <a href="/">Already have an account? Login</a>
    </div>
  );

export default Signup;
