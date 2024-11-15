import React, { useState } from 'react';
import {Link} from "react-router-dom";
import { useDarkMode} from "../store.tsx";

import {makeApiCall} from "../makeApiCall.ts";

function SignUp() {
    const [firstname, setFirstName] = useState('');
    const [lastname , setLastName ] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // const [response   ,setResponse] =useState({
    //     email:null,
    //     firstname:null,
    //     lastname:null,
    //     password:null
    // });


    const darkMode:boolean = useDarkMode((state)=>state.isDarkMode)

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const userData = {
            email:email,
            firstname:firstname,
            lastname:lastname,
            picture:"",
            password:password,


        };
        makeApiCall('post', "/auth/register", userData, 'multipart')
            .then((res) => {console.log(res)})
            .catch((error)=> {
                console.log("error", error)
            })

    }

    return (
        <div className={`flex items-center justify-center min-h-screen bg-l-pbg dark:bg-d-pbg ${darkMode ? "dark" : ""}`}>
            <div className="w-full max-w-md p-8 space-y-8 bg-l-sbg dark:bg-d-sbg rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-center text-l-primary dark:text-d-primary">
                    Sign Up
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label
                            htmlFor="First Name"
                            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                        >
                            First Name
                        </label>
                        <input
                            type="text"
                            id="firstname"
                            value={firstname}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                            className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                            placeholder="Enter your FirstName"
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="Last Name"
                            className="block text-sm font-medium text-l-secondary dark:text-d-secondary"
                        >
                            Last Name
                        </label>
                        <input
                            type="text"
                            id="lastname"
                            value={lastname}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                            className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                            placeholder="Enter your LastName"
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
                            onChange={(e) => setEmail(e.target.value)}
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
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full px-4 py-2 mt-1 border rounded-md focus:outline-none border-l-formBorder dark:border-d-formBorder focus:ring-2 focus:ring-l-formText_Focus dark:focus:ring-d-formText_Focus"
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full px-4 py-2 font-bold text-l-btnText dark:text-d-btnText bg-l-btn dark:bg-d-btn rounded-md hover:bg-l-btnHover dark:hover:bg-d-btnHover focus:outline-none shadow-lg shadow-l-btnShadow dark:shadow-d-btnShadow"
                    >
                        Sign Up
                    </button>
                </form>
                <p className="text-sm text-center text-l-secondary dark:text-d-secondary">
                    Already have an account?{" "}
                    <Link to="/login" className="text-l-formText_Focus dark:text-d-formText_Focus hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
            {/*{response && (*/}
            {/*    <div>*/}
            {/*        <h2>User Added:</h2>*/}
            {/*        <p>ID: {response.firstname}</p>*/}
            {/*        <p>Username: {response.lastname}</p>*/}
            {/*        <p>Email: {response.email}</p>*/}
            {/*    </div>*/}
            {/*)}*/}
        </div>
    );
}

export default SignUp;
