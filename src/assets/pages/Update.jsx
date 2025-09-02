import React from 'react';
import { useParams } from 'react-router-dom';

const Update = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-8">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Update Recipe</h1>
        <p className="text-gray-600">Update recipe with ID: <span className="font-mono">{id}</span></p>
        {/* Form similar to Create can go here */}
      </div>
    </div>
  );
};

export default Update;
