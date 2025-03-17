import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDarkMode } from '../store.tsx';
import { FaArrowLeft } from 'react-icons/fa';
import { makeApiCall } from '../makeApiCall.tsx';

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const darkmode = useDarkMode(state => state.isDarkMode);

  const handleChangePassword = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = {
      oldPassword: oldPassword,
      newPassword: newPassword,
    };
    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('All fields are required');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New password and confirm password do not match');
      return;
    }
    if (newPassword == confirmPassword && newPassword == oldPassword) {
      setError("The new password can't be the same as the old one");
      return;
    }
    makeApiCall({
      method: 'PATCH',
      url: '/users/change-password',
      auth: true,
      data,
    })
      .then(() => {
        navigate('/profile');
      })
      .catch(error => {
        if (error.status == 400) setError('The old password is wrong');
        console.log(error);
      });
  };

  return (
    <div
      className={`min-h-screen bg-l-pbg dark:bg-d-pbg flex flex-col ${darkmode ? 'dark' : ''}`}
    >
      <nav className="flex items-center p-4 bg-l-sbg dark:bg-d-sbg shadow-md">
        <button
          onClick={() => navigate('/profile')}
          className="text-l-primary dark:text-d-primary text-lg flex items-center gap-2"
        >
          <FaArrowLeft />
          <span>Back</span>
        </button>
      </nav>

      <div className="flex items-center justify-center flex-grow p-4">
        <form
          onSubmit={handleChangePassword}
          className="w-full max-w-md bg-l-sbg dark:bg-d-sbg p-6 rounded-lg shadow-md space-y-4"
        >
          <h2 className="text-2xl font-bold text-center text-l-primary dark:text-d-primary">
            Change Password
          </h2>

          {error && (
            <p className="text-error dark:text-d-error text-center">{error}</p>
          )}

          <div className="flex flex-col">
            <label
              htmlFor="oldPassword"
              className="text-l-secondary dark:text-d-secondary mb-1"
            >
              Old Password
            </label>
            <input
              id="oldPassword"
              type="password"
              value={oldPassword}
              onChange={e => setOldPassword(e.target.value)}
              className="w-full px-4 py-2 bg-l-pbg dark:bg-d-pbg border border-l-formBorder dark:border-d-formBorder rounded-lg text-l-primary dark:text-d-primary focus:ring focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="newPassword"
              className="text-l-secondary dark:text-d-secondary mb-1"
            >
              New Password
            </label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 bg-l-pbg dark:bg-d-pbg border border-l-formBorder dark:border-d-formBorder rounded-lg text-l-primary dark:text-d-primary focus:ring focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="confirmPassword"
              className="text-l-secondary dark:text-d-secondary mb-1"
            >
              Confirm New Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 bg-l-pbg dark:bg-d-pbg border border-l-formBorder dark:border-d-formBorder rounded-lg text-l-primary dark:text-d-primary focus:ring focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText rounded-lg hover:bg-l-btnHover dark:hover:bg-d-btnHover shadow-lg"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChangePassword;
