import { useState } from "react";


export default function Profile({ fullname, role, years_of_experience, skills }) {

    const [showHide, setshowHide] = useState(false);

     function showHideSkills(){
    //    setshowHide((prev)=>(!prev));
    // setshowHide(()=> setshowHide(!showHide)) 
    setshowHide((prev)=> (!prev))
        
    
     }

  return (
    <>
      <h2>Full Name: {fullname}</h2>
      <h2>Role: {role}</h2>
      <h2>Years of experience: {years_of_experience}</h2>

      <button onClick={showHideSkills}> Skills: </button>
      {showHide && skills.map((skill, index) => (
        <h2 key={index}>{skill}</h2>
      ))}
    </>
  );
}
