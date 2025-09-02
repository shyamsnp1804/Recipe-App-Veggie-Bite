import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">About This App</h1>
      <p className="text-lg text-gray-600 max-w-2xl text-center mb-4">
        This is a simple recipe app where you can explore, create, and manage your favourite vegetarian dishes.
        Made with ❤️ using React and Tailwind CSS.
      </p>
      <p className="text-md text-green-700 max-w-2xl text-center mb-2">
        Discover new flavors and healthy recipes every day!
      </p>
      <p className="text-md text-green-700 max-w-2xl text-center mb-2">
        Save your favorites and share them with friends and family.
      </p>
      <p className="text-md text-green-700 max-w-2xl text-center">
        Cooking made easy, fun, and delicious—one recipe at a time.
      </p>
    </div>
  );
};

export default About;
