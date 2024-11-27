// import React, { useEffect, useState } from 'react';
// import { useDarkMode } from '../store.tsx';
// import { makeApiCall } from '../makeApiCall.tsx';
// import { Link } from 'react-router-dom';
//
// const VerifyAccount = () => {
//   const [code, setCode] = useState<string[]>(Array(7).fill(''));
//   const darkMode: boolean = useDarkMode(state => state.isDarkMode);
//
//   useEffect(() => {
//     makeApiCall({
//       method: 'PATCH',
//       url: '/user/verify/new',
//     })
//         .then(() => {})
//         .catch(err => console.error(err));
//   }, []);
//
//   const handleChange = (value: string, index: number) => {
//     if (value === '' || (value.length === 1 && !isNaN(Number(value)))) {
//       const newCode = [...code];
//       newCode[index] = value;
//       setCode(newCode);
//
//       if (value && index < 6) {
//         const nextInput = document.getElementById(`code-input-${index + 1}`);
//         if (nextInput) (nextInput as HTMLInputElement).focus();
//       }
//     }
//   };
//   const handleCodeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const fullCode = code.join('');
//     if (fullCode.length === 7) {
//     } else {
//       alert('Please enter a valid 7-digit code.');
//     }
//   };
//     const fullCode = code.join('');
//
//     makeApiCall({
//       method: 'PATCH',
//       url: '/user/verify',
//       data: {code: fullCode }, // Include the code with email and password
//     })
//       .then(() => alert('verify reset successful!'))
//       .catch(err => console.error(err));
//   };
//
//
//
//   const handleKeyDown = (
//     e: React.KeyboardEvent<HTMLInputElement>,
//     index: number,
//   ) => {
//     if (e.key === 'Backspace' && !code[index] && index > 0) {
//       const prevInput = document.getElementById(`code-input-${index - 1}`);
//       if (prevInput) {
//         (prevInput as HTMLInputElement).focus();
//       }
//     }
//   };
//
//   return (
//     <div
//       className={`flex items-center justify-center min-h-screen bg-l-pbg dark:bg-d-pbg ${
//         darkMode ? 'dark' : ''
//       }`}
//     >
//       <div className="w-full max-w-md p-8 space-y-8 bg-l-sbg dark:bg-d-sbg rounded-lg shadow-lg">
//         <h2 className="text-2xl font-bold text-center text-l-primary dark:text-d-primary"></h2>
//
//         <form onSubmit={handleCodeSubmit} className="space-y-6">
//           <div className="flex justify-center gap-2">
//             {code.map((digit, index) => (
//               <input
//                 key={index}
//                 id={`code-input-${index}`}
//                 type="text"
//                 maxLength={1}
//                 value={digit}
//                 onChange={e => handleChange(e.target.value, index)}
//                 onKeyDown={e => handleKeyDown(e, index)}
//                 className="w-12 h-12 text-center text-lg font-bold border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
//               />
//             ))}
//           </div>
//
//           <button
//             type="submit"
//             className="w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg shadow-l-btnShadow dark:shadow-d-btnShadow"
//           >
//             Verify Code
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };
//
// export default VerifyAccount;
