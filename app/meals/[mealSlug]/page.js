//this is dynamic name ofter measl whatever type it should take our any name it display below return statment 
//localhost:3000/meals/somthing or abc or karthik or anything values
//dynamically changing the value
//[mealsSlug] this is dynamic value any think typing that values 

import Image from 'next/image'
import classes from './page.module.css'
import { getMeal} from '@/lib/meals';
import { notFound } from 'next/navigation';

export async function generatemetadata () {
    const meal = getMeal(params.mealSlug);
    return {
        title: meal.title,
        description: meal.summary,
    };
}


export  default async function MealsDetailsPage({params}){
//  const meal = getMeal(params.mealSlug);
const {mealSlug} = await params;

const meal = getMeal(mealSlug);

if(!meal){
    notFound();
}

meal.instructions = meal.instructions.replace(/\n/g,'<br/>')
    return (
        <>
       <header className={classes.header}>
           <div className={classes.image}>
               <Image src={meal.image} alt={meal.title} fill/>
           </div>

           <div className={classes.headerText}>
              <h1>{meal.title}</h1>
              <p className={classes.creator}>
                 by
                 <a href={`mailto:${meal.creator_email}`}>{meal.creator}</a>
              </p>
              <p className={classes.summary}>{meal.summary}</p>
           </div>
       </header>
       <main>
            <p 
                className={classes.instructions} 
                dangerouslySetInnerHTML={{
                __html: meal.instructions,
            }} >
            </p>
       </main>
       </>
    )
}

