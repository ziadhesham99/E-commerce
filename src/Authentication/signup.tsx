import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDarkMode, useIdStore, useIsLoggedIn } from '../store.tsx';
import { makeApiCall } from '../makeApiCall.tsx';
import { FaArrowLeft } from 'react-icons/fa';

function SignUp() {
  const [phase, setPhase] = useState(0);
  const [firstname, setFirstName] = useState('');
  const [lastname, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [gender, setGender] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [floor, setFloor] = useState<number | undefined>();
  const [details, setDetails] = useState('');
  const [label, setLabel] = useState('');
  const [birthDate, setBirthDate] = useState('');
  // const [country] = useState('Egypt');
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const labelText = ['Home', 'Work', 'Other'];
  const navigate = useNavigate();
  //const [selectedLabel , setSelectedLabel] =useState("");
  const setUserId = useIdStore(state => state.setUserId);
  const setIsLoggedIn = useIsLoggedIn(state => state.setIsLoggedIn);

  const setValue = setter => event => setter(event.target.value);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = {
      email: email,
      firstname: firstname,
      lastname: lastname,
      gender: gender,
      // phoneNumber: phoneNumber,
      password: password,
      confirmPassword: confirmPassword,
      birthdate: new Date(birthDate).toISOString(),
      // country: country,
      // address: address,
      // apartment: apartment,
      // floor: floor,
      // details: details,
      // label: label,
    };
    makeApiCall({
      method: 'POST',
      url: '/auth/register',
      data,
    })
      .then(res => {
        setUserId(res.id);
        setIsLoggedIn(true);
        navigate('/');
      })
      .catch(error => {
        console.log(error);
      });
  };

  return (
    <div
      className={`flex items-center justify-center min-h-screen bg-l-pbg dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <div className="w-full max-w-md  p-8 m-2 space-y-8 bg-l-sbg dark:bg-d-sbg rounded-lg shadow-lg">
        <div
          className={`${phase == 0 ? '' : 'flex justify-center items-center w-full'} `}
        >
          {phase == 0 ? (
            ''
          ) : (
            <button
              type="button"
              className={`block text-sm font-medium text-l-btnText dark:text-d-primary mr-auto px-4 py-2 bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg shadow-l-btnShadow dark:shadow-d-btnShadow`}
              onClick={() => setPhase(0)}
            >
              <FaArrowLeft />
            </button>
          )}
          <h2 className="text-2xl font-bold text-center text-l-primary dark:text-d-primary mr-auto">
            Sign Up
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          {phase == 0 ? (
            <>
              <div className={`flex gap-2`}>
                <div>
                  <label
                    htmlFor="firstname"
                    className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                  >
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstname"
                    value={firstname}
                    onChange={setValue(setFirstName)}
                    required
                    className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                    placeholder="Enter your FirstName"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastname"
                    className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                  >
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastname"
                    value={lastname}
                    onChange={setValue(setLastName)}
                    required
                    className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                    placeholder="Enter your LastName"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="phoneNumber"
                  className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  maxLength={14}
                  value={phoneNumber}
                  onChange={setValue(setPhoneNumber)}
                  required
                  className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                  placeholder="Enter your Phone Number"
                />
              </div>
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
                  onChange={setValue(setEmail)}
                  required
                  className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={setValue(setPassword)}
                  required
                  className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                  placeholder="Enter your password"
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
                  type="Password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={setValue(setConfirmPassword)}
                  required
                  className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                  placeholder="Enter your confirmPassword"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-l-secondary dark:text-d-secondary">
                  Gender
                </label>
                <div className="mt-2 flex space-x-4 text-l-secondary dark:text-d-secondary">
                  <div>
                    <input
                      type="radio"
                      id="male"
                      name="gender"
                      value="Male"
                      onChange={setValue(setGender)}
                      checked={gender === 'Male'}
                      className={` accent-l-btn dark:accent-d-btn`}
                    />
                    <label htmlFor="male" className="ml-2 text-sm">
                      Male
                    </label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      id="female"
                      name="gender"
                      value="Female"
                      onChange={setValue(setGender)}
                      checked={gender === 'Female'}
                      className={` accent-l-btn dark:accent-d-btn`}
                    />
                    <label htmlFor="female" className="ml-2 text-sm">
                      Female
                    </label>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <label
                  htmlFor="birthDate"
                  className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                >
                  birthDate
                </label>
                <input
                  type="date"
                  id="birthDate"
                  value={birthDate}
                  onChange={setValue(setBirthDate)}
                  max={new Date().toISOString().split('T')[0]}
                  required
                  className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                  placeholder="Enter your BirthDate"
                />
              </div>
              <div>
                <label
                  htmlFor="address"
                  className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                >
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  value={address}
                  onChange={setValue(setAddress)}
                  required
                  className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                  placeholder="Enter your Address"
                />
              </div>
              <div>
                <label
                  htmlFor="apartment"
                  className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                >
                  Apartment
                </label>
                <input
                  type="text"
                  id="apartment"
                  value={apartment}
                  onChange={setValue(setApartment)}
                  required
                  className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                  placeholder="Enter your Apartment"
                />
              </div>
              <div>
                <label
                  htmlFor="floor"
                  className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                >
                  Floor
                </label>
                <input
                  type="number"
                  id="floor"
                  value={floor}
                  onChange={e => setFloor(parseInt(e.target.value, 10))}
                  required
                  className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                  placeholder="Enter your Floor"
                />
              </div>
              <div>
                <label
                  htmlFor="details"
                  className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                >
                  Details
                </label>
                <input
                  type="text"
                  id="details"
                  value={details}
                  onChange={setValue(setDetails)}
                  required
                  className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                  placeholder="Enter your Details"
                />
              </div>

              <div>
                <label
                  htmlFor="Label"
                  className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                >
                  label
                </label>

                <div className="mt-2 flex space-x-4 text-l-secondary dark:text-d-secondary">
                  {labelText.map(e => (
                    <div>
                      <input
                        type="radio"
                        id={e}
                        value={e}
                        onChange={setValue(setLabel)}
                        checked={label === e}
                        className={`accent-l-btn dark:accent-d-btn`}
                      />
                      <label htmlFor="male" className="ml-2 text-sm">
                        {e}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {phase == 0 ? (
            <button
              type="button"
              onClick={e => {
                setPhase(1);
                e.preventDefault();
              }}
              className="w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg shadow-l-btnShadow dark:shadow-d-btnShadow"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg shadow-l-btnShadow dark:shadow-d-btnShadow"
            >
              Sign Up
            </button>
          )}
        </form>

        <p className="text-sm text-center text-l-secondary dark:text-d-secondary">
          Already have an account ?{' '}
          <Link
            to="/auth/login"
            className="text-l-formText_Focus dark:text-d-formText_Focus hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
