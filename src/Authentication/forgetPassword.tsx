import React, { useState } from 'react';
import { useDarkMode } from '../store.tsx';
import { makeApiCall } from '../makeApiCall.tsx';
import { Link } from 'react-router-dom';

const ForgetPassword = () => {
  const [phase, setPhase] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState<string[]>(Array(7).fill(''));
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);

  const handleEmailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    makeApiCall({
      method: 'PATCH',
      url: '/user/forgot-password',
      data: { email },
    })
      .then(() => {
        setPhase(2);
      })
      .catch(err => console.error(err));
  };

  const handleCodeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fullCode = code.join('');
    if (fullCode.length === 7) {
      // Validate the code and proceed to the next phase
      setPhase(3); // Move to the password reset phase
    } else {
      alert('Please enter a valid 7-digit code.');
    }
  };

  const handlePasswordReset = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const fullCode = code.join('');

    makeApiCall({
      method: 'PATCH',
      url: '/user/reset-password',
      data: { email, code: fullCode, password: newPassword }, // Include the code with email and password
    })
      .then(() => alert('Password reset successful!'))
      .catch(err => console.error(err));
  };

  const handleChange = (value: string, index: number) => {
    if (value === '' || (value.length === 1 && !isNaN(Number(value)))) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      if (value && index < 6) {
        const nextInput = document.getElementById(`code-input-${index + 1}`);
        if (nextInput) (nextInput as HTMLInputElement).focus();
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-input-${index - 1}`);
      if (prevInput) {
        (prevInput as HTMLInputElement).focus();
      }
    }
  };

  return (
    <div
      className={`flex items-center justify-center min-h-screen bg-l-pbg dark:bg-d-pbg ${
        darkMode ? 'dark' : ''
      }`}
    >
      <div className="w-full max-w-md p-8 space-y-8 bg-l-sbg dark:bg-d-sbg rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center text-l-primary dark:text-d-primary">
          {phase === 1 && 'Forgot Password'}
          {phase === 2 && 'Enter Verification Code'}
          {phase === 3 && 'Reset Password'}
        </h2>

        {/* Phase 1: Enter Email */}
        {phase === 1 && (
          <form onSubmit={handleEmailSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
              >
                Enter your email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                placeholder="Enter your email"
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg shadow-l-btnShadow dark:shadow-d-btnShadow"
            >
              Submit
            </button>
            <p className="text-sm text-center text-l-secondary dark:text-d-secondary">
              Know the password ?{' '}
              <Link
                to="/auth/login"
                className="text-l-formText_Focus dark:text-d-formText_Focus hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        )}

        {/* Phase 2: Enter Code */}
        {phase === 2 && (
          <form onSubmit={handleCodeSubmit} className="space-y-6">
            <div className="flex justify-center gap-2">
              {code.map((digit, index) => (
                <input
                  key={index}
                  id={`code-input-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={e => handleChange(e.target.value, index)}
                  onKeyDown={e => handleKeyDown(e, index)}
                  className="w-12 h-12 text-center text-lg font-bold border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                />
              ))}
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg shadow-l-btnShadow dark:shadow-d-btnShadow"
            >
              Verify Code
            </button>
          </form>
        )}

        {/* Phase 3: Reset Password */}
        {phase === 3 && (
          <form onSubmit={handlePasswordReset} className="space-y-6">
            <div>
              <label
                htmlFor="newPassword"
                className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
              >
                New Password
              </label>
              <input
                type="password"
                id="newPassword"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
                className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
              >
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                placeholder="Confirm new password"
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg shadow-l-btnShadow dark:shadow-d-btnShadow"
            >
              Reset Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgetPassword;
