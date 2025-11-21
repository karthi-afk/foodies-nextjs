//this our share form image uploader
// this most importent whenevr uploading file here 
"use client"

import { useRef, useState } from 'react'

import Image from 'next/image';

import classes from './image-picker.module.css'

export default function ImagePicker({label , name}){
 const [pickedImage , setPickedImage] = useState(); //for preview our image
 const imageInput =  useRef();

    function handlePickClick(){
        imageInput.current.click();
    }

    function handleImageChange(event){
        const file = event.target.files[0];

        if(!file){
            return;
        }

        const fileReader = new FileReader();

        fileReader.onload  = () => {
            setPickedImage(fileReader.result);
        } ;

        fileReader.readAsDataURL(file);
    }

    return (
        <div className={classes.picker}>
              <label htmlFor={name}>{label}</label>

              <div className={classes.controls}>
                <div className={classes.preview}>
                     {!pickedImage && <p> No image picked yet.</p>}

                     {pickedImage && <Image src={pickedImage} alt="The image selected by the user."
                      fill />} 
                </div>
                 <input 
                 className={classes.input}//i used css file option not display before clicking the below button
                 type="file" 
                 id={name} 
                 accept="image/png image/jpeg" 
                 name={name}
                 ref={imageInput}
                //  multiple
                 onChange={handleImageChange} 
                    
                 /> 
                  <button className={classes.button} type="button" onClick={handlePickClick}>
                    pick an Image
                  </button>
                 </div>
        </div>
       
    )
}