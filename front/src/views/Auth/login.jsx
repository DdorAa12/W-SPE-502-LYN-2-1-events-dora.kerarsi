import Register from "./register"
import { useNavigate } from 'react-router-dom';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';
import { faDiscord } from '@fortawesome/free-brands-svg-icons';

const Login = ({ setIsAuthenticated }) => {
  const GoogleAuth = async () => {
    const response = await fetch('http://localhost:8000/oauth', {
      method: 'post'
    });
    const data = await response.json();
    const authWindow = window.open(
      data.url,
      '_blank',
      'width=600,height=600'
    );
    window.addEventListener('message', (event) => {
      if (event.origin !== 'http://localhost:8000') {
        return;
      }

      if (event.data.status === 'authenticated') {
        console.log('User authenticated!');
        localStorage.setItem('user' , JSON.stringify(event.data.user) )
        console.log(event.data.user)
        setIsAuthenticated(true);
      }
    });
    
  };

  const navigate = useNavigate();
  const handleRegisterClick = () => {
    navigate('/register');
  };

  const DiscordAuth = async () => {
    const authWindow = window.open(
      'https://discord.com/oauth2/authorize?client_id=1282643842528448614&response_type=code&redirect_uri=http%3A%2F%2Flocalhost%3A8000%2Foauth%2Fdiscord&scope=identify+email+connections',
      '_blank',
      'width=600,height=600'
    );
    window.addEventListener('message', (event) => {
      if (event.origin !== 'http://localhost:8000') {
        return;
      }

      if (event.data.status === 'authenticated') {
        console.log('User authenticated!');
        console.log("user:" ,   event.data)
        localStorage.setItem('user' , JSON.stringify(event.data.user))
        setIsAuthenticated(true);
      }
    });
   
  } 

  return (
    <section className="flex items-center justify-center h-screen p-4 bg-black-100">
      <div className="w-full max-w-lg bg-[#252525] rounded-lg shadow-lg p-6 border-2 border-[#D75A46] ">
        <form>
          {/* Sign-in options */}
          <div className="flex flex-row items-center justify-center mb-4 space-x-2 border-2 border-[#D75A46] rounded-lg p-2">
            <p className="text-sm sm:text-lg text-white">Sign in with</p>

            <FontAwesomeIcon icon={faGoogle} onClick={GoogleAuth}
            />
            <FontAwesomeIcon icon={faDiscord} onClick={DiscordAuth} />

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
            <a href="#" className="text-primary" onClick={handleRegisterClick}>Register</a>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Login;
