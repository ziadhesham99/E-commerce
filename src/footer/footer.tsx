import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { t } from 'i18next';

const Footer = () => {
  return (
    <footer className="bg-l-sbg dark:bg-d-sbg text-l-primary dark:text-d-primary py-8 w-full">
      <div className="max-w-screen-xl mx-auto px-6 ">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
          <div>
            <h3 className="text-xl font-semibold mb-4">{t('About Us')}</h3>
            <p className="text-l-secondary dark:text-d-secondary text-sm">
              {t(
                'We are an e-commerce platform dedicated to offering the best\nproducts at competitive prices. With a focus on customer\nsatisfaction, we strive to make online shopping easy and\nenjoyable.',
              )}
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">{t('Helpful Links')}</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="hover:text-l-btn hover:underline">
                  {t('About Us')}
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-l-btn hover:underline">
                  {t('Contact')}
                </a>
              </li>
              <li>
                <a href="/faq" className="hover:text-l-btn hover:underline">
                  {t('FAQ')}
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service Section */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              {t('Customer Service')}
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/returns" className="hover:text-l-btn hover:underline">
                  {t('Returns & Exchanges')}
                </a>
              </li>
              <li>
                <a
                  href="/shipping"
                  className="hover:text-l-btn hover:underline"
                >
                  {t('Shipping Information')}
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-l-btn hover:underline">
                  {t('Privacy Policy')}
                </a>
              </li>
              <li>
                <a href="/terms" className="hover:text-l-btn hover:underline">
                  {t('Terms & Conditions')}
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us Section */}
          <div>
            <h3 className="text-xl font-semibold mb-4">{t('Follow Us')}</h3>
            <div className="flex space-x-4 text-2xl">
              <a
                href="https://facebook.com"
                className="hover:text-l-btn dark:hover:text-d-btn"
              >
                <FaFacebook />
              </a>
              <a
                href="https://twitter.com"
                className="hover:text-l-btn dark:hover:text-d-btn"
              >
                <FaTwitter />
              </a>
              <a
                href="https://instagram.com"
                className="hover:text-l-btn dark:hover:text-d-btn"
              >
                <FaInstagram />
              </a>
              <a
                href="https://linkedin.com"
                className="hover:text-l-btn dark:hover:text-d-btn"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-l-secondary dark:border-d-secondary mt-8 pt-4 text-center text-sm">
          <p>&copy; {2024} E-Commerce, All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
