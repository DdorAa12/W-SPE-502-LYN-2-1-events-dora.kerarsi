import { useNavigate } from 'react-router-dom';
import React from 'react';



const Register = () => {
    const navigate = useNavigate();


    const  GoogleAuth = async() => {
    
        const response = await fetch ('http://localhost:8000/oauth' , {
            method: 'post'
        });
        const data = await response.json();
        window.location.href = data.url;
        console.log(data)
    } 

    const handleRegisterClick = () => {
        navigate('/');
      };
    return (
      <section className="flex items-center justify-center h-screen p-4 bg-black-100">
        <button type='button'  onClick={GoogleAuth}> test </button>
        <div className="w-full max-w-lg bg-[#252525] rounded-lg shadow-lg p-6 border-2 border-[#D75A46] ">
          <form>
            {/* Sign-in options */}
            <div className="flex flex-row items-center justify-center mb-4 space-x-2 border-2 border-[#D75A46] rounded-lg p-2">
              <p className="text-sm sm:text-lg text-white">Register with</p>
  
              {/* Social Media buttons */}
              <button
                type="button"
                className="inline-block h-8 sm:h-9 w-8 sm:w-9 rounded-full bg-primary text-white p-1 sm:p-2 shadow transition hover:bg-primary-accent"
              >
                {/* Facebook Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" className="h-full w-full">
                  <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0 129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                </svg>
              </button>
  
              {/* Twitter Icon */}
              <button
                type="button"
                className="inline-block h-8 sm:h-9 w-8 sm:w-9 rounded-full bg-primary text-white p-1 sm:p-2 shadow transition hover:bg-primary-accent"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="h-full w-full">
                  <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                </svg>
              </button>
  
              {/* LinkedIn Icon */}
              <button
                type="button"
                className="inline-block h-8 sm:h-9 w-8 sm:w-9 rounded-full bg-primary text-white p-1 sm:p-2 shadow transition hover:bg-primary-accent"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="h-full w-full">
                  <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                </svg>
              </button>
            </div>
  
            {/* Separator */}
            <div className="flex items-center my-4">
              <div className="flex-grow border-t border-gray-300"></div>
              <p className="mx-4 text-sm sm:text-base text-white">Or</p>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>
  
            {/* Email input */}
            <div className="relative mb-4">
              <input
                type="email"
                className="w-full border rounded px-3 py-2 text-sm text-white bg-transparent border-gray-300 focus:outline-none focus:border-primary"
                placeholder="Email address"
              />
            </div>
  
            {/* Password input */}
            <div className="relative mb-4">
              <input
                type="password"
                className="w-full border rounded px-3 py-2 text-sm text-white bg-transparent border-gray-300 focus:outline-none focus:border-primary"
                placeholder="Password"
              />
            </div>
  
            {/* Remember me and Forgot password */}
            <div className="flex justify-between items-center mb-4 text-xs sm:text-sm text-white">
              <div>
                <input type="checkbox" className="mr-2" id="rememberMe" />
                <label htmlFor="rememberMe">Remember me</label>
              </div>
              <a href="#" className="text-primary">Forgot password?</a>
            </div>
  
            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-primary text-white rounded py-2 text-sm sm:text-base shadow-md hover:bg-primary-accent focus:bg-primary-accent transition duration-200 border-2 border-[#D75A46]"
            >
              Login
            </button>
  
            {/* Register link */}
            <p className="mt-2 text-center text-xs sm:text-sm text-white">
              Don't have an account?{" "}
              <a href="#" className="text-primary" onClick={handleRegisterClick}>Login</a>
            </p>
          </form>
        </div>
      </section>
    );
  };
  
export default Register;
  