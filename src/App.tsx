import { Route, Routes } from 'react-router-dom';
import Home from './Home/home';
import Login from './Authentication/login.tsx';
import SignUp from './Authentication/signup.tsx';
import ForgetPassword from './Authentication/forgetPassword.tsx';
import NotFoundPage from './NotFound/notFound.tsx';
import ProfilePage from './profile/profile.tsx';
import ChangePassword from './Authentication/changePassword.tsx';
import Cart from './Cart/cart.tsx';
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
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}
export default App;
