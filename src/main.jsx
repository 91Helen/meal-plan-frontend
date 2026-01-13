import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';
import { MyMeals } from './MyMeals';
import { getAllMeals,addMeal, editMeal, deleteMeal } from '../FetchMeals';
import { useEffect, useState } from 'react';



function App() {
  const[myMeal, setMeal] = useState([]);
  const [title, setTitle] = useState("");
  const [editing, setEditing] = useState(false);
  const [mealId, setMealId] = useState("");


  useEffect(() => {
    getAllMeals(setMeal)
  }, [])


  const updatingInInput = (_id,title) => {
    setEditing(true)
    setTitle(title)
    setMealId(_id)
  }
  
  return (
    <div>
      <h1>MEAL PLAN</h1>
      <input type="text" 
      placeholder="Add a meal" 
      value= {title}
      onChange= {(e) =>setTitle(e.target.value)}/>

      <button 
      disabled={!title}
      onClick=
      {editing ? () => editMeal(mealId, title, setMeal, setTitle, setEditing) :
        () => addMeal(title,setTitle, setMeal)}>{editing ? "Editing" : "Add"}</button>
    
    {myMeal.map((meal) => <MyMeals key={meal._id} text={meal.title}
    updatingInInput = {() => updatingInInput(meal._id, meal.title)}
    deleteMeal={() => deleteMeal(meal._id, setMeal)}
    /> )}
     
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('app'));
root.render(<App />);
