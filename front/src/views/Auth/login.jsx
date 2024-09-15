import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGoogle } from '@fortawesome/free-brands-svg-icons';
import { faDiscord } from '@fortawesome/free-brands-svg-icons';

const Login = ({ setIsAuthenticated }) => {
  const GoogleAuth = async () => {
    const response = await fetch('http://localhost:8000/oauth', {
      method: 'POST'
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
        localStorage.setItem('user', JSON.stringify(event.data.user))
        localStorage.setItem('token', JSON.stringify(event.data.token))

        setIsAuthenticated(true);
        authWindow.close();
      }
    });
    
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

          <div className="flex flex-row items-center justify-center mb-4 space-x-2 border-2 border-[#D75A46] rounded-lg p-2">
            <p className="text-sm sm:text-lg text-white">Sign in with</p>

            <FontAwesomeIcon icon={faGoogle} onClick={GoogleAuth}
            />
            <FontAwesomeIcon icon={faDiscord} onClick={DiscordAuth} />
          </div>

        </form>
      </div>
    </section>
  );
};

export default Login;