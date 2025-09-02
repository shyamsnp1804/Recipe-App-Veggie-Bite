import { Routes, Route } from 'react-router-dom';

import Home from '../assets/pages/Home';
import About from '../assets/pages/About';
import Update from '../assets/pages/Update';
import Favourite from '../assets/pages/Favourite';
import RecipeWrapper from '../components/RecipeWrapper'; 
import Recipe from '../components/Recipe';

const Mainroutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/favourite" element={<Favourite />} />
      <Route path="/update/:id" element={<Update />} />

      {/* All recipe-related routes managed here */}
      <Route path="/*" element={<RecipeWrapper />} />
      
    </Routes>
  );
};

export default Mainroutes;
