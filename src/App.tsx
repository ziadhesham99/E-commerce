import { Route, Routes } from 'react-router-dom';
import Home from './Home/home';
import Login from './Authentication/login.tsx';
import SignUp from './Authentication/signup.tsx';
import ForgetPassword from './Authentication/forgetPassword.tsx';
import NotFoundPage from './NotFound/notFound.tsx';
import ProfilePage from './profile/profile.tsx';
import ChangePassword from './Authentication/changePassword.tsx';
import Cart from './Cart/cart.tsx';
import PastOrders from './Cart/orders.tsx';
import Product from './Product/product.tsx';
import AdminPanel from './Management/adminPanel.tsx';
import Users from './Management/List/users.tsx';
import Sales from './Management/List/sales.tsx';
import Products from './Management/List/products.tsx';
import Orders from './Management/List/orders.tsx';
import AddRemove from './Management/List/add_remove.tsx';
import Categories from './Management/List/categories.tsx';
import AllProducts from './Product/allProducts.tsx';
import HelpCenter from './Help/helpCenter.tsx';
import ContactUs from './Help/contactUs.tsx';
import EditProduct from './Management/List/editProduct.tsx';
import AddImage from './Management/List/addImage.tsx';
import EditUser from './Management/List/editUser.tsx';
import React from 'react';
import Wishlist from './Wishlist/wishlist.tsx';

//import VerifyAccount from './Authentication/verification.tsx';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/signup" element={<SignUp />} />
        {/*<Route path="/verifyaccount" element={<VerifyAccount />} />*/}
        <Route path="/auth/forgetpassword" element={<ForgetPassword />} />
        <Route path="/auth/changepassword" element={<ChangePassword />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/pastorders" element={<PastOrders />} />
        <Route path="/helpcenter" element={<HelpCenter />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/product" element={<Product />} />
        <Route path="/allproducts" element={<AllProducts />} />
        <Route path="/adminPanel" element={<AdminPanel />}>
          <Route path="users" element={<Users />} />
          <Route path="products" element={<Products />} />
          <Route path="categories" element={<Categories />} />
          <Route path="orders" element={<Orders />} />
          <Route path="sales" element={<Sales />} />
          <Route path="add_remove" element={<AddRemove />} />
          <Route path="addImage" element={<AddImage />} />
          <Route path="editProduct" element={<EditProduct />} />
          <Route path="editUser" element={<EditUser />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
