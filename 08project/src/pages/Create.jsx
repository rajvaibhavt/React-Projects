import { nanoid } from 'nanoid'
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import { recipecontext } from '../context/RecipeContext'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'


function Create() {
    const navigate = useNavigate();
    const{data,setdata} =  useContext(recipecontext)
    const {register,handleSubmit,reset}=useForm()
     const  SubmitHandler = (recipe)=>{
        recipe.id = nanoid()
    
         setdata(prev => [...prev, recipe] );
        toast.success("New recipe created !")
         reset();
         navigate("/recipies");
     }
  return (
     <form onSubmit={handleSubmit(SubmitHandler)}>
        <input className=' block border-b outline-0  p-2 '
         {...register("image")} 
         type="url"
         placeholder= 'enter image url '
          
          />
         <small
          className='text-red-400'>this is how the errro is shown 
           </small>
        
        <input className=' block border-b outline-0  p-2 '
         {...register("title")} 
         type='text'
    
          placeholder='Recipe title ' /> 
        <input className=' block border-b outline-0  p-2 '
         {...register("chef")} 
         type='text'
    
          placeholder='Chef Name' /> 

        <textarea className=' block  border-b  outline-0 placeholder '
         {...register("desc")} 
         
          placeholder='//start from here ' > 
          </textarea>
        <textarea className=' block  border-b  outline-0 placeholder '
         {...register("ingr")} 
         
          placeholder='//write ingredients seperated by comma' > 
          </textarea>
        
        <textarea 
        className=' block border-b outline-0  p-2 '
         {...register("inst")} 
         
          placeholder="write instruction  seperated by comma" > 
          </textarea>
          
        <select
        className=' block border-b outline-0  p-2 '
         {...register("Categories")} 
         
           > 
          <option value="breakfast"> Breakfast</option>
          <option value="lunch"> Lunch</option>
          <option value="dinner"> Dineer</option>
          </select>
          
          
             <button type="submit" className=' mt-5 block bg-gray-900'> Save Recipe</button>

     </form>
  )
}

export default Create