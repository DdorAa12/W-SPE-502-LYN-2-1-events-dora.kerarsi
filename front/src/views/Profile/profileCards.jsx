import React, { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';

function base64ToBlob(base64, mime) {
  const byteCharacters = window.atob(base64);
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mime });
}

function ProfileCard() {
  const email = JSON.parse(localStorage.getItem('user')).email;
  const [user, setUser] = useState({});
  const [image, setImage] = useState('');
  const [name, setName] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState('');

  useEffect(() => {
    const email = JSON.parse(localStorage.getItem('user')).email;
    const url = 'http://localhost:8000/oauth/user?' + new URLSearchParams({ email }).toString();

    fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch the user');
        }
        return response.json();
      })
      .then((data) => {
        console.log('User fetched successfully:', data);
        setUser(data);
        setName(data.given_name);
        setImage(data.picture);
        setNewName(data.given_name);
      })
      .catch((error) => {
        console.error('Error fetching user:', error);
      });
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      const reader = new FileReader();

      reader.onloadend = () => {
        const base64Data = reader.result.split(',')[1];
        const mimeType = 'image/jpeg';
        const blob = base64ToBlob(base64Data, mimeType);

        // Update the image state to display the image immediately
        const imageURL = reader.result;  // Get the full base64-encoded string
        setImage(imageURL);  // Update image state with the base64 data

        const formData = new FormData();
        formData.append('picture', blob, 'image.jpg');
        formData.append('email', JSON.parse(localStorage.getItem('user')).email);

        // Send the image to the server
        fetch('/oauth/update', {
          method: 'POST',
          body: formData,
        })
          .then((response) => console.log('Image uploaded successfully'))
          .catch((error) => console.error('Error uploading image:', error));
      };

      if (file) {
        reader.readAsDataURL(file); // Read the file as a base64 string
      }
    },
  });

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setName(newName); // Update name in state
    setIsEditing(false);
  };

  const handleChangeName = () => {
    // Construire l'URL avec les paramètres de requête
    const url = `http://localhost:8000/oauth/update?email=${encodeURIComponent(email)}&given_name=${encodeURIComponent(newName)}`;
    
    console.log('Request URL:', url);  // Log the URL avec les paramètres
    
    fetch(url, {
      method: 'GET',  // Utiliser GET
      headers: {
        'Content-Type': 'application/json',  // Facultatif pour GET, mais peut être laissé pour cohérence
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to update the user');
        }
        return response.json();  // Convertir la réponse en JSON
      })
      .then(data => {
        console.log('User updated successfully:', data);
        setUser(data);  // Mettre à jour les informations utilisateur
        setName(data.given_name);  // Mettre à jour le nom
      })
      .catch(error => {
        console.error('Error updating user:', error);
      });
  };
  
  
  return (
    <div className="flex items-center justify-center min-h-screen bg-black-100 p-6">
      <div className="relative flex flex-col lg:flex-row rounded-xl bg-black-100 text-gray-700 shadow-lg
                      w-full max-w-lg lg:max-w-4xl mx-auto border-2 border-[#D75A46] p-6 lg:p-8">
        <div className="relative flex-shrink-0 w-full lg:w-1/2 h-72 lg:h-96 overflow-hidden rounded-xl bg-black-100 shadow-lg">
          <div
            {...getRootProps({ className: 'relative w-full h-full cursor-pointer' })}
            className="w-full h-full flex items-center justify-center bg-gray-200 rounded-xl overflow-hidden"
          >
            <input {...getInputProps()} />
            {image ? (
              <img src={image} alt="profile-picture" className="object-cover w-full h-full rounded-xl" />
            ) : (
              <div className="absolute inset-0 bg-gray-700 bg-opacity-50 flex items-center justify-center text-white rounded-xl">
                <span>Drag and drop an image here</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col p-6 text-center lg:text-left lg:pl-6 lg:pt-6 lg:w-1/2">
          <h4 className="mb-4 text-2xl sm:text-3xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased text-[#D75A46]">
            {name || 'Loading...'}
          </h4>
          <p className="block text-base sm:text-lg md:text-xl font-medium leading-relaxed text-[#D75A46]" id="mail">
            {email || 'Loading...'}
          </p>
          <div className="p-4 text-center lg:text-left">
            <button
              onClick={handleEditToggle}
              className="px-6 py-2 text-white bg-[#D75A46] rounded-lg text-lg"
            >
              {isEditing ? 'Cancel' : 'Edit'}
            </button>
          </div>

          {isEditing && (
            <form onSubmit={handleSubmit} className="flex flex-col items-center p-4 bg-[#D75A46] rounded-b-xl">
              <div className="mb-4 w-full">
                <label htmlFor="name" className="block text-sm font-bold text-black-100">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-xl bg-black-100 shadow-sm"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-black px-6 py-2 text-white rounded-lg text-lg"
                onClick={handleChangeName}
              >
                Save
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
