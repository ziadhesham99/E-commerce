import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDarkMode, useIdStore, useIsLoggedIn } from '../store';
import { makeApiCall } from '../makeApiCall';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const setUserId = useIdStore(state => state.setUserId);
  const setIsLoggedIn = useIsLoggedIn(state => state.setIsLoggedIn);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const data = {
      email: email,
      password: password,
    };

    makeApiCall({
      method: 'POST',
      url: '/auth/login',
      data,
    })
      .then(res => {
        setUserId(res.id);
        setIsLoggedIn(true);
        navigate('/');
      })
      .catch(error => {
        const status = error?.response?.status;
        if (status === 400 || status === 404 || status === 401) {
          setPasswordError(true);
        } else {
          console.log('Unexpected error:', error);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <>
      <div
        className={`flex items-center justify-center min-h-screen bg-l-pbg dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
      >
        <div className="w-full max-w-md p-8 space-y-8 bg-l-sbg dark:bg-d-sbg rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-center text-l-primary dark:text-d-primary">
            Login
          </h2>

          {/* ✅ FIXED FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={e => {
                  setEmail(e.target.value);
                  setPasswordError(false);
                }}
                required
                className={`w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus  ${passwordError ? 'border-red-600 dark:border-red-600' : ''}`}
                placeholder="Enter your email"
              />
            </div>

            <div className="max-w-md mx-auto bg-l-sbg dark:bg-d-sbg rounded-lg relative">
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                >
                  Password
                </label>

                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value);
                    setPasswordError(false);
                  }}
                  required
                  className={`w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus ${passwordError ? 'border-red-600 dark:border-red-600' : ''}`}
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute right-4 top-9 text-sm text-l-secondary dark:text-d-secondary focus:outline-none"
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>

                {passwordError && (
                  <p className="text-sm text-error dark:text-d-error mt-2">
                    Incorrect email or password. Please try again.
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full px-4 py-2 text-white font-semibold rounded-lg shadow-md focus:outline-none ${
                isLoading
                  ? 'bg-l-btnHover dark:bg-d-btnHover cursor-not-allowed'
                  : 'bg-l-btn dark:bg-d-btn hover:bg-l-btnHover dark:hover:bg-d-btnHover'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <span>Loading</span>
                  <div className="w-4 h-4 border-2 border-l-btnText border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : (
                'Login'
              )}
            </button>
          </form>

          <p className="text-sm text-center text-l-secondary dark:text-d-secondary">
            Don't have an account?{' '}
            <Link
              to="/auth/signup"
              className="text-l-formText_Focus dark:text-d-formText_Focus hover:underline"
            >
              Sign up
            </Link>
          </p>

          <p className="text-sm text-center text-l-secondary dark:text-d-secondary">
            Can't remember the password?{' '}
            <Link
              to="/auth/forgetpassword"
              className="text-l-formText_Focus dark:text-d-formText_Focus hover:underline"
            >
              Forget the password
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;
