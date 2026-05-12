import React, { useContext } from 'react'
import { useParams } from 'react-router-dom';
import { recipecontext } from '../context/RecipeContext';

function Singlerecipe() {
    const data = useContext(recipecontext);
    const params = useParams();
    console.log(data, params.id)
    const recipe = data.find(recipe => params.id==recipe.id)
    console.log(recipe)
  return (
    <div>Singlerecipe</div>
  );
}

export default Singlerecipe