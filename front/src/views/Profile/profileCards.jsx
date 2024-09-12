import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';

function ProfileCard() {
  const [image, setImage] = useState('https://www.material-tailwind.com/img/team-3.jpg');
  const [name, setName] = useState('Natalie Paisley');
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(name);
  
  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();
    
    reader.onloadend = () => {
      setImage(reader.result);
    };
    
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setName(newName);
    setIsEditing(false);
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
            <img
              src={image}
              alt="profile-picture"
              className="object-cover w-full h-full rounded-xl"
            />
            {!image && (
              <div className="absolute inset-0 bg-gray-700 bg-opacity-50 flex items-center justify-center text-white rounded-xl">
                <span>Drag and drop an image here</span>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col p-6 text-center lg:text-left lg:pl-6 lg:pt-6 lg:w-1/2">
          <h4 className="mb-4 text-2xl sm:text-3xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased text-[#D75A46]">
            {name}
          </h4>
          <p className="block text-base sm:text-lg md:text-xl font-medium leading-relaxed text-[#D75A46]" id="mail">
            nathalis@gmail.com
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
            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center p-4 bg-[#D75A46] rounded-b-xl lg:rounded-b-none lg:border-l lg:border-[#D75A46] lg:pl-6"
            >
              <div className="mb-4 w-full">
                <label htmlFor="name" className="block text-sm font-bold text-black-100">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-xl bg-black-100 shadow-sm focus:outline-none focus:ring- focus:border-black sm:text-sm"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-black px-6 py-2 text-white rounded-lg text-lg"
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
