import React from 'react';

const Sortie = () => {
  return (
    <div className="w-full max-w-sm md:max-w-md lg:max-w-lg h-64 sm:h-80 overflow-auto bg-gray-100 p-4 rounded-xl shadow-md">
      <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold mb-4 text-gray-800">Scrollable Content</h2>
      <p className="text-base sm:text-lg lg:text-xl mb-4 text-gray-700">
        This section has a fixed height and will become scrollable if the content overflows.
      </p>
      <p className="text-base sm:text-lg lg:text-xl mb-4 text-gray-700">
        The height is consistent with the ProfileCard component to maintain visual alignment.
      </p>
      <p className="text-base sm:text-lg lg:text-xl mb-4 text-gray-700">
        Additional content here to demonstrate scrolling. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum.
      </p>
      <p className="text-base sm:text-lg lg:text-xl mb-4 text-gray-700">
        Continue adding more content to test scrolling behavior. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
      </p>
    </div>
  );
}

export default Sortie;
