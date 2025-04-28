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
import Users from './Management/pages/users.tsx';
import Sales from './Management/pages/sales.tsx';
import Products from './Management/pages/products.tsx';
import Orders from './Management/pages/orders.tsx';
import AddRemove from './Management/control/add_remove.tsx';
import Categories from './Management/pages/categories.tsx';
import AllProducts from './Product/allProducts.tsx';
import HelpCenter from './Help/helpCenter.tsx';
import ContactUs from './Help/contactUs.tsx';
import EditProduct from './Management/control/editProduct.tsx';
import AddImage from './Management/control/addImage.tsx';
import EditUser from './Management/control/editUser.tsx';
import Wishlist from './Wishlist/wishlist.tsx';
import VerifyAccount from './Authentication/verification.tsx';
import Others from './Management/pages/others.tsx';
import Country from './Management/others/country.tsx';
import Coupon from './Management/others/coupon.tsx';
import Discount from './Management/others/discount.tsx';
import Promo from './Management/others/promo.tsx';
import Store from './Management/others/store.tsx';
import CouponControl from './Management/control/coupon_control.tsx';
import CountryControl from './Management/control/country_control.tsx';
import StoreControl from './Management/control/store_control.tsx';
import DiscountControl from './Management/control/discount_control.tsx';
import CheckoutPage from '@/checkOut/ckeckOut.tsx';
function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/signup" element={<SignUp />} />
        <Route path="/verifyaccount" element={<VerifyAccount />} />
        <Route path="/auth/forgetpassword" element={<ForgetPassword />} />
        <Route path="/auth/changepassword" element={<ChangePassword />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/pastorders" element={<PastOrders />} />
        <Route path="/helpcenter" element={<HelpCenter />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/products/product" element={<Product />} />
        <Route path="/products" element={<AllProducts />} />
        <Route path="/cart/checkout" element={<CheckoutPage />} />
        <Route path="/admin" element={<AdminPanel />}>
          <Route path="users" element={<Users />} />
          <Route path="products" element={<Products />} />
          <Route path="categories" element={<Categories />} />
          <Route path="orders" element={<Orders />} />
          <Route path="sales" element={<Sales />} />
          <Route path="add_remove" element={<AddRemove />} />
          <Route path="addImage" element={<AddImage />} />
          <Route path="editProduct" element={<EditProduct />} />
          <Route path="editUser" element={<EditUser />} />
          <Route path="others" element={<Others />}>
            <Route path="country" element={<Country />} />
            <Route path="coupon" element={<Coupon />} />
            <Route path="discount" element={<Discount />} />
            <Route path="promo" element={<Promo />} />
            <Route path="store" element={<Store />} />
            <Route path="coupon_control" element={<CouponControl />} />
            <Route path="country_control" element={<CountryControl />} />
            <Route path="store_control" element={<StoreControl />} />
            <Route path="discount_control" element={<DiscountControl />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
