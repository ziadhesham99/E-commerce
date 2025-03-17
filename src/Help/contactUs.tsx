import React, { useState } from 'react';
import { useDarkMode } from '../store.tsx';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { FaWhatsapp } from 'react-icons/fa';
import { makeApiCall } from '../makeApiCall.tsx';

export default function ContactUs() {
  const darkMode = useDarkMode(state => state.isDarkMode);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      title: formData.title,
      description: formData.description,
    };
    makeApiCall({
      method: 'POST',
      url: '/customer-service',
      auth: true,
      data,
    })
      .then(() => {
        setIsSubmitted(true);
      })
      .catch(e => {
        console.log(e);
      });
  };

  return (
    <div
      className={` h-screen grid text-sm sm:text-md bg-l-pbg text-l-primary dark:text-d-primary dark:bg-d-pbg ${darkMode ? 'dark' : ''}`}
    >
      <NavBar />
      <div className="w-11/12 sm:w-5/6 mx-auto py-8">
        <h1 className="text-2xl font-bold text-l-primary dark:text-d-primary mb-6">
          Contact Us
        </h1>
        {!isSubmitted ? (
          <form className="space-y-6  " onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="title"
                className="block font-medium text-l-secondary dark:text-d-secondary"
              >
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 mt-1 text-black border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                required
              />
            </div>
            <div>
              <label
                htmlFor="description"
                className="block font-medium text-l-secondary dark:text-d-secondary"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2 mt-1 border text-black rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                rows={4}
                required
              ></textarea>
            </div>

            <center>
              <button
                type="submit"
                className="w-4/5 px-4 py-2 rounded-md shadow-md bg-l-btn text-l-btnText hover:bg-l-btnHover dark:bg-d-btn dark:text-d-btnText dark:hover:bg-d-btnHover transition"
              >
                Submit
              </button>
            </center>
          </form>
        ) : (
          <div className="bg-l-sbg dark:bg-d-sbg shadow-md rounded-lg p-6 text-center">
            <h2 className="text-lg font-bold text-l-primary dark:text-d-primary">
              Thank You!
            </h2>
            <p className="text-l-secondary dark:text-d-secondary mt-2">
              Your message has been received. We will get back to you shortly.
            </p>
          </div>
        )}
      </div>

      <div className="max-w-4xl mx-auto py-6 px-4">
        <div className="flex flex-col sm:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 sm:mb-0">
            <FaWhatsapp className="text-2xl text-green-500" />
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="text-l-primary dark:text-d-primary hover:underline"
            >
              +1234567890
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
