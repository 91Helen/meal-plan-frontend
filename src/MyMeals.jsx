import React from "react";       
import { MdDelete } from "react-icons/md";
import { CiEdit } from "react-icons/ci";

export const MyMeals = ({text, updatingInInput, deleteMeal}) => {
    return(
        <div>
            <p>{text}</p>
            <CiEdit onClick={updatingInInput}/>
            <MdDelete onClick={deleteMeal} />
        </div>
    )
}