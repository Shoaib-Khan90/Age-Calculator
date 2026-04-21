import React, { useState } from 'react'
import "./Age.css"

const Age = () => {

    const [age , setAge] = useState("")
    const [birthdate , setBirthDate] = useState("")

    const handleAge = (e) => {
        setBirthDate(e.target.value)
    }

    const Calculate = () => {
        const today = new Date ();
        const birthDate = new Date(birthdate)

        let age = today.getFullYear() - birthDate.getFullYear()
        const monthDiff = today.getMonth() - birthDate.getMonth()
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDay() < birthDate.getDate())){
            age--
        }
        setAge(age)
    }

    const Reset = () => {
        setBirthDate("")
        setAge("")
    }

  return (
    <div className='App'>
        <div className='Main'>
      <h1>Age Calculator</h1>
      <p>The Age Calculate Can Determine The Age Or Interval Between Two Dates . The Calculate Age Will Be Displayed In Years .</p>
      <div className='Body'>
        <div className='Date-Of-Birth'>
        <h2>Date Of Birth</h2>
        <input type="date" onChange={handleAge} value={birthdate}/>
        <div className='btn'>
        <button onClick={Calculate}>Calculate Age</button>
        <button onClick={Reset} style={{marginLeft:"20px"}}>Reset</button>
        </div>
        </div>
        <div className='Age'>
        <h2>Your Age Is :</h2>
        <h1>{age>0 ? `${age}`: ''}</h1>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Age
