'use server';

import { redirect } from 'next/dist/server/api-utils';
import {saveMeal} from './meals';
import { revalidatePath } from 'next/cache';

function isInvalidText(text){
    return !text || text.trim() === ' ' ;
}

//server side code creation attached to action={sharmeal}
  export  async function shareMeal(prevState,formData){

   const meal = {
    title : formData.get('title'),
    summary : formData.get('summary'),
    instructions: formData.get('instructions'),
    image: formData.get('image'),
    creator: formData.get('name'),
    creator_email: formData.get('email')
   }
// if(!meal.title || meal.title.trim() === ''){

// }
if(
    isInvalidText(meal.title) ||
    isInvalidText(meal.summary) ||
    isInvalidText(meal.instructions) ||
    isInvalidText(meal.creator) ||
    isInvalidText(meal.creator_email) ||
    !meal.creator_email.includes('@') ||
    !meal.image ||
    meal.image.size === 0
){
    // throw new Error('Invalid input')
    return {
        message:'Invalide input.'
    }
}

//   console.log(meal)
 await saveMeal(meal);
 //triggering cache revalidation
 revalidatePath('/meals');
 redirect('/meals');
}
