import React from 'react';
import { FaShoppingCart, FaHeart, FaList } from 'react-icons/fa';
import NavBar from '../components/navBar.tsx';
import DrawerMenu from '../components/drawerMenu.tsx';
import { useDarkMode } from '../store.tsx';
import Footer from '../footer/footer.tsx';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const navigate = useNavigate();
  const user = {
    name: 'John Doe',
    avatar: 'https://via.placeholder.com/150', // Replace with actual user avatar URL
    email: 'john.doe@example.com',
    listedAds: 8,
    wishlist: 12,
    cartItems: 3,
    joinDate: '2021-07-25',
  };
  const handleDeleteAccount = () => {
    if (
      window.confirm(
        'Are you sure you want to delete your account? This action cannot be undone.',
      )
    ) {
      console.log('Account deleted'); // Replace with your delete account logic.
      alert('Your account has been successfully deleted.');
    }
  };

  return (
    <div
      className={`min-h-screen bg-l-pbg dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <DrawerMenu />
      <NavBar />
      <div className="max-w-4xl mx-auto p-6">
        {/* Profile Section */}
        <div className="text-center mb-8">
          {/* Profile Picture */}
          <img
            src={user.avatar}
            alt="Profile Picture"
            className="w-32 h-32 rounded-full mx-auto border-4 border-l-primary dark:border-d-primary"
          />
          {/* User Name */}
          <h1 className="text-3xl font-semibold text-l-primary dark:text-d-primary mt-4">
            {user.name}
          </h1>
          {/* Email */}
          <p className="text-l-secondary dark:text-d-secondary text-lg mt-2">
            {user.email}
          </p>
        </div>

        {/* User Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Listed Ads */}
          <div className="bg-l-sbg dark:bg-d-sbg p-6 rounded-lg shadow-lg text-center">
            <FaList className="text-4xl text-l-primary dark:text-d-primary mb-4" />
            <h2 className="text-xl font-medium text-l-primary dark:text-d-primary">
              Listed Ads
            </h2>
            <p className="text-lg text-l-secondary dark:text-d-secondary mt-2">
              {user.listedAds}
            </p>
          </div>

          {/* Wishlist */}
          <div className="bg-l-sbg dark:bg-d-sbg p-6 rounded-lg shadow-lg text-center">
            <FaHeart className="text-4xl text-l-primary dark:text-d-primary mb-4" />
            <h2 className="text-xl font-medium text-l-primary dark:text-d-primary">
              Wishlist
            </h2>
            <p className="text-lg text-l-secondary dark:text-d-secondary mt-2">
              {user.wishlist}
            </p>
          </div>

          {/* Cart */}
          <div className="bg-l-sbg dark:bg-d-sbg p-6 rounded-lg shadow-lg text-center">
            <FaShoppingCart className="text-4xl text-l-primary dark:text-d-primary mb-4" />
            <h2 className="text-xl font-medium text-l-primary dark:text-d-primary">
              Cart
            </h2>
            <p className="text-lg text-l-secondary dark:text-d-secondary mt-2">
              {user.cartItems}
            </p>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-l-sbg dark:bg-d-sbg p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold text-l-primary dark:text-d-primary mb-4">
            Additional Information
          </h2>
          <p className="text-lg text-l-secondary dark:text-d-secondary">
            Member Since: <span className="font-medium">{user.joinDate}</span>
          </p>
          {/* You can add more information here like "Address", "Phone Number", etc. */}
        </div>
      </div>
      <div className="flex flex-col items-center gap-4 mt-8">
        {/* Change Password Button */}
        <button
          onClick={() => navigate('/auth/changepassword')}
          className="w-4/5 md:w-1/3 py-2 bg-l-btn dark:bg-d-btn text-l-btnText dark:text-d-btnText rounded-lg hover:bg-l-btnHover dark:hover:bg-d-btnHover shadow-lg transition-colors"
        >
          Change Password
        </button>

        {/* Delete Account Button */}
        <button
          onClick={handleDeleteAccount}
          className="mb-3.5 w-4/5 md:w-1/3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 shadow-lg transition-colors"
        >
          Delete Account
        </button>
      </div>
      <Footer />
    </div>
  );
};

export default ProfilePage;
