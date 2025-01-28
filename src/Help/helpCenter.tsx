import React from 'react';
import { useDarkMode } from '../store.tsx';
import NavBar from '../components/navBar.tsx';
import Footer from '../footer/footer.tsx';
import { Link } from 'react-router-dom';

const HelpCenter: React.FC = () => {
  const darkMode: boolean = useDarkMode(state => state.isDarkMode);

  const faqItems = [
    {
      question: 'How can I track my order?',
      answer:
        "You can track your order by going to the 'Past Orders' page and clicking on the 'View Details' button for your order.",
    },
    {
      question: 'What is the return policy?',
      answer:
        'We accept returns within 30 days of delivery. Items must be in original condition.',
    },
    {
      question: 'How do I contact customer support?',
      answer:
        "You can reach out to our customer support via the 'Contact Us' page or by emailing support@example.com.",
    },
    {
      question: 'Can I change or cancel my order?',
      answer:
        'Orders can be changed or canceled within 2 hours of placing them. Please contact support for assistance.',
    },
  ];

  return (
    <div className={`text-sm sm:text-md ${darkMode ? 'dark' : ''}`}>
      <NavBar />
      <div className="max-w-4xl mx-auto p-4">
        <h1 className="text-2xl font-bold mb-6 text-l-primary dark:text-d-primary">
          Help Center
        </h1>
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="bg-l-pbg dark:bg-d-pbg shadow-md rounded-lg p-4"
            >
              <h2 className="text-lg font-semibold text-l-primary dark:text-d-primary">
                {item.question}
              </h2>
              <p className="text-l-secondary dark:text-d-secondary mt-2">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6 bg-l-pbg dark:bg-d-pbg shadow-md rounded-lg p-4">
          <h2 className="text-lg font-semibold text-l-primary dark:text-d-primary">
            Need More Help?
          </h2>
          <p className="text-l-secondary dark:text-d-secondary mt-2">
            If you still have questions or need further assistance, please visit
            our
            <Link
              to="/contactus"
              className="text-blue-600 dark:text-blue-400 underline ml-1"
            >
              Contact Us
            </Link>{' '}
            page.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HelpCenter;
