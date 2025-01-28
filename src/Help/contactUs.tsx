import React, { useState } from 'react';
import { useDarkMode } from '../store.tsx';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';

const ContactUs: React.FC = () => {
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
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
    setIsSubmitted(true);
    // Logic to send data to a server can be added here
  };

  return (
    <div className={`text-sm sm:text-md ${darkMode ? 'dark' : ''}`}>
      <NavBar />
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6 text-l-primary dark:text-d-primary">
          Contact Us
        </h1>
        {!isSubmitted ? (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="block text-l-primary dark:text-d-primary font-medium"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-2 border rounded-md shadow-sm bg-l-pbg dark:bg-d-pbg text-l-primary dark:text-d-primary"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-l-primary dark:text-d-primary font-medium"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 border rounded-md shadow-sm bg-l-pbg dark:bg-d-pbg text-l-primary dark:text-d-primary"
                required
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-l-primary dark:text-d-primary font-medium"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-2 border rounded-md shadow-sm bg-l-pbg dark:bg-d-pbg text-l-primary dark:text-d-primary"
                rows={4}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow-md"
            >
              Submit
            </button>
          </form>
        ) : (
          <div className="bg-l-pbg dark:bg-d-pbg shadow-md rounded-lg p-4 text-center">
            <h2 className="text-lg font-bold text-l-primary dark:text-d-primary">
              Thank You!
            </h2>
            <p className="text-l-secondary dark:text-d-secondary mt-2">
              Your message has been received. We will get back to you shortly.
            </p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default ContactUs;
