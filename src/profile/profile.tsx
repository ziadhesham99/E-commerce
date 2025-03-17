import React, { useEffect, useState } from 'react';
import { FaShoppingCart, FaHeart } from 'react-icons/fa';
import NavBar from '../components/navBar.tsx';
import DrawerMenu from '../components/drawerMenu.tsx';
import { useDarkMode } from '../store.tsx';
import Footer from '../footer/footer.tsx';
import { useNavigate } from 'react-router-dom';
import { makeApiCall } from '../makeApiCall.tsx';
import Cookies from 'js-cookie';

type User = {
  id: string;
  email: string;
  firstname: string;
  lastname: string;
  phoneNumber: string;
  gender: 'Male' | 'Female';
  totalSpent: number;
  createdAt: string;
  emailVerified: boolean;
  phoneVerified: boolean;
};

const ProfilePage = () => {
  const darkMode = useDarkMode(state => state.isDarkMode);
  const [userData, setUserData] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState<{
    firstname: string;
    lastname: string;
  }>({
    firstname: '',
    lastname: '',
  });

  const navigate = useNavigate();

  useEffect(() => {
    makeApiCall({
      method: 'GET',
      url: '/users/me',
      auth: true,
    })
      .then(res => {
        setUserData(res);
        setEditedData({ firstname: res.firstname, lastname: res.lastname });
      })
      .catch(err => console.error('Error fetching user data:', err));
  }, []);

  const handleDeleteAccount = () => {
    if (!userData) return;
    if (
      window.confirm(
        'Are you sure you want to delete your account? This action cannot be undone.',
      )
    ) {
      makeApiCall({
        method: 'DELETE',
        url: `/users/${userData.id}`,
        auth: true,
      })
        .then(() => {
          Cookies.remove('userId');
          navigate('home');
        })
        .catch(err => console.error('Error deleting account:', err));
    }
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    if (userData) {
      setEditedData({
        firstname: userData.firstname,
        lastname: userData.lastname,
      });
    }
    setIsEditing(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    if (!userData) return;

    makeApiCall({
      method: 'PATCH',
      url: `/users/${userData.id}`,
      auth: true,
      data: {
        firstname: editedData.firstname,
        lastname: editedData.lastname,
      },
    })
      .then(updatedUser => {
        setUserData(updatedUser);
        setIsEditing(false);
      })
      .catch(err => console.error('Error updating user data:', err));
  };

  return (
    <div
      className={`min-h-screen bg-l-pbg dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <DrawerMenu />
      <NavBar />
      <div className="max-w-4xl mx-auto p-6">
        {userData ? (
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-semibold text-l-primary dark:text-d-primary mt-4">
                {userData.firstname} {userData.lastname}
              </h1>
            </div>

            <div className="max-w-md mx-auto bg-l-sbg dark:bg-d-sbg p-6 rounded-lg shadow-md">
              <div className="mb-4">
                <label className="block text-sm font-medium text-l-primary dark:text-d-primary">
                  First Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="firstname"
                    value={editedData.firstname}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg p-2 w-full dark:bg-d-sbg dark:text-d-primary"
                  />
                ) : (
                  <p className="text-l-secondary dark:text-d-secondary">
                    {userData.firstname}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-l-primary dark:text-d-primary">
                  Last Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="lastname"
                    value={editedData.lastname}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded-lg p-2 w-full dark:bg-d-sbg dark:text-d-primary"
                  />
                ) : (
                  <p className="text-l-secondary dark:text-d-secondary">
                    {userData.lastname}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-l-primary dark:text-d-primary">
                  Email
                </label>

                <p className="text-l-secondary dark:text-d-secondary text-lg mt-2">
                  {userData.email}{' '}
                  {userData.emailVerified ? (
                    <button className="text-sm px-2 py-1 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText rounded-md shadow-lg cursor-default transition-colors">
                      ✓ Verified
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        navigate('/verifyaccount');
                      }}
                      className="text-sm float-right px-2 py-1 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover shadow-lg transition-colors"
                    >
                      Verify
                    </button>
                  )}
                </p>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-d-primary">
                  Phone Number
                </label>
                <p className="text-l-secondary dark:text-d-secondary text-lg mt-2">
                  {userData.phoneNumber}{' '}
                  {userData.phoneVerified ? (
                    <button className="text-sm px-2 py-1 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText rounded-md shadow-lg cursor-default transition-colors">
                      ✓ Verified
                    </button>
                  ) : (
                    <button
                      // onClick={handleVerifyPhone}
                      className="text-sm float-right px-2 py-1 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText rounded-lg hover:bg-l-btnHover dark:hover:bg-d-btnHover shadow-lg transition-colors"
                    >
                      Verify
                    </button>
                  )}
                </p>
              </div>

              {isEditing && (
                <div className="flex gap-4 mt-3">
                  <button
                    onClick={handleSaveChanges}
                    className="px-4 py-2 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText rounded-lg hover:bg-l-btnHover dark:hover:bg-d-btnHover transition"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-8 mt-8">
              <div
                className="cursor-pointer bg-l-sbg dark:bg-d-sbg p-6 rounded-lg shadow-lg text-center"
                onClick={() => {
                  navigate('/wishlist');
                }}
              >
                <FaHeart className="text-4xl text-l-primary dark:text-d-primary mb-4" />
                <h2 className="text-xl font-medium text-l-primary dark:text-d-primary">
                  Wishlist
                </h2>
              </div>
              <div
                className=" cursor-pointer bg-l-sbg dark:bg-d-sbg p-6 rounded-lg shadow-lg text-center"
                onClick={() => {
                  navigate('/cart');
                }}
              >
                <FaShoppingCart className="text-4xl text-l-primary dark:text-d-primary mb-4" />
                <h2 className="text-xl font-medium text-l-primary dark:text-d-primary">
                  Cart
                </h2>
              </div>
            </div>
          </>
        ) : (
          <p className="text-center text-l-secondary dark:text-d-secondary">
            Loading user data...
          </p>
        )}
      </div>
      <div className="flex flex-col items-center gap-4 mt-8">
        {!isEditing ? (
          <button
            onClick={handleEditClick}
            className="w-4/5 md:w-1/3 mt-3 px-4 py-2 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText rounded-lg hover:bg-l-btnHover dark:hover:bg-d-btnHover transition"
          >
            Edit
          </button>
        ) : null}
        <button
          onClick={() => navigate('/auth/changepassword')}
          className="w-4/5 md:w-1/3 py-2 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText rounded-lg hover:bg-l-btnHover dark:hover:bg-d-btnHover shadow-lg transition-colors"
        >
          Change Password
        </button>
        <button
          onClick={handleDeleteAccount}
          disabled={!userData}
          className="mb-3.5 w-4/5 md:w-1/3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 shadow-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Delete Account
        </button>
      </div>
      <Footer />
    </div>
  );
};

export default ProfilePage;
