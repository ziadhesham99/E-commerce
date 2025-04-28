import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDarkMode } from '@/store.tsx';
import { makeApiCall } from '@/makeApiCall.tsx';

const CheckoutPage = () => {
  const darkMode = useDarkMode(state => state.isDarkMode);
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [building, setBuilding] = useState('');
  const [floor, setFloor] = useState('');
  const [apartment, setApartment] = useState('');

  useEffect(() => {
    try {
      makeApiCall({
        method: 'GET',
        url: '/users/me',
        auth: true,
      }).then(res => {
        setFirstName(res.firstname);
        setLastName(res.lastname);
        setEmail(res.email);
      });
    } catch (e) {
      console.log(e);
    }
  }, [id]);

  const setValue = setter => event => setter(event.target.value);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = {
      orderId: id,
      currency: 'EGP',
      deliveryNeeded: true,
      billingData: {
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone_number: phoneNumber,
        street: street,
        city: city,
        country: 'EG',
        building: building,
        floor: floor,
        apartment: apartment,
      },
    };
    console.log(formData);
    try {
      makeApiCall({
        method: 'POST',
        url: 'payments/pay',
        data: formData,
        auth: true,
      }).then(res => {
        console.log(res);
      });
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-l-pbg dark:bg-d-pbg px-4 ${
        darkMode ? 'dark' : ''
      }`}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-d-sbg p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold text-l-primary dark:text-d-primary mb-6 text-center">
          Checkout
        </h2>

        <div className={`md:flex md:gap-4 w-full`}>
          {/* First Name */}
          <div className="w-full mb-4">
            <label
              htmlFor="first_name"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              First Name
            </label>
            <input
              id="first_name"
              name="first_name"
              value={firstName}
              onChange={setValue(setFirstName)}
              required
              className="w-full mt-1 px-4 py-2 border rounded  border-l-formBorder dark:border-d-formBorder text-black focus:outline-none focus:border-l-formText_Focus dark:focus:border-d-formText_Focus"
            />
          </div>

          {/* Last Name */}
          <div className="w-full mb-4">
            <label
              htmlFor="last_name"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Last Name
            </label>
            <input
              id="last_name"
              name="last_name"
              value={lastName}
              onChange={setValue(setLastName)}
              required
              className="w-full mt-1 px-4 py-2 border rounded  border-l-formBorder dark:border-d-formBorder text-black focus:outline-none focus:border-l-formText_Focus dark:focus:border-d-formText_Focus"
            />
          </div>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={setValue(setEmail)}
            required
            className="w-full mt-1 px-4 py-2 border rounded  border-l-formBorder dark:border-d-formBorder text-black focus:outline-none focus:border-l-formText_Focus dark:focus:border-d-formText_Focus"
          />
        </div>

        {/* Phone Number */}
        <div className="mb-4">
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
            className="w-full mt-1 px-4 py-2 border rounded  border-l-formBorder dark:border-d-formBorder text-black focus:outline-none focus:border-l-formText_Focus dark:focus:border-d-formText_Focus"
            placeholder="Enter your Phone Number"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="city"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            City
          </label>
          <select
            id="city"
            name="city"
            value={city}
            onChange={setValue(setCity)}
            required
            className="w-full mt-1 px-4 py-2 border rounded  border-l-formBorder dark:border-d-formBorder text-black focus:outline-none focus:border-l-formText_Focus dark:focus:border-d-formText_Focus"
          >
            <option value="">Select a city</option>
            <option value="Cairo">Cairo</option>
            <option value="Giza">Giza</option>
            <option value="Alexandria">Alexandria</option>
            <option value="Shubra El-Kheima">Shubra El-Kheima</option>
            <option value="Port Said">Port Said</option>
            <option value="Suez">Suez</option>
            <option value="Luxor">Luxor</option>
            <option value="Asyut">Asyut</option>
            <option value="Ismailia">Ismailia</option>
            <option value="Faiyum">Faiyum</option>
            <option value="Zagazig">Zagazig</option>
            <option value="Aswan">Aswan</option>
            <option value="Damietta">Damietta</option>
            <option value="Minya">Minya</option>
            <option value="Beni Suef">Beni Suef</option>
            <option value="Qena">Qena</option>
            <option value="Sohag">Sohag</option>
            <option value="Hurghada">Hurghada</option>
            <option value="6th of October">6th of October</option>
            <option value="Obour">Obour</option>
            <option value="New Cairo">New Cairo</option>
          </select>
        </div>

        {/* Street */}
        <div className="mb-4">
          <label
            htmlFor="street"
            className="block text-sm font-medium  text-l-secondary dark:text-d-secondary"
          >
            Street Address
          </label>
          <input
            id="street"
            name="street"
            value={street}
            onChange={setValue(setStreet)}
            required
            className="w-full mt-1 px-4 py-2 border rounded  border-l-formBorder dark:border-d-formBorder text-black focus:outline-none focus:border-l-formText_Focus dark:focus:border-d-formText_Focus"
          />
        </div>

        {/* Building */}
        <div className="mb-4">
          <label
            htmlFor="building"
            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
          >
            Building
          </label>
          <input
            id="building"
            name="building"
            value={building}
            onChange={setValue(setBuilding)}
            required
            className="w-full mt-1 px-4 py-2 border rounded  border-l-formBorder dark:border-d-formBorder text-black focus:outline-none focus:border-l-formText_Focus dark:focus:border-d-formText_Focus"
          />
        </div>

        <div className={`md:flex md:gap-3 w-full`}>
          {/* Floor */}
          <div className="w-full mb-6">
            <label
              htmlFor="floor"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Floor
            </label>
            <input
              id="floor"
              name="floor"
              value={floor}
              onChange={setValue(setFloor)}
              required
              className="w-full mt-1 px-4 py-2 border rounded  border-l-formBorder dark:border-d-formBorder text-black focus:outline-none focus:border-l-formText_Focus dark:focus:border-d-formText_Focus"
            />
          </div>

          {/* Apartment */}
          <div className="w-full mb-6">
            <label
              htmlFor="apartment"
              className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
            >
              Apartment
            </label>
            <input
              id="apartment"
              name="apartment"
              value={apartment}
              onChange={setValue(setApartment)}
              required
              className="w-full mt-1 px-4 py-2 border rounded  border-l-formBorder dark:border-d-formBorder text-black focus:outline-none focus:border-l-formText_Focus dark:focus:border-d-formText_Focus"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-l-btn dark:bg-d-btn hover:bg-l-btnHover dark:hover:bg-d-btnHover text-l-btnText dark:text-d-btnText font-semibold py-2 px-4 rounded shadow-sm shadow-l-btnShadow dark:shadow-d-btnShadow transition duration-300"
        >
          Proceed to Payment
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
