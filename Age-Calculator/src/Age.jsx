import React from 'react'
import "./Age.css"

const Age = () => {
  return (
    <div className='App'>
        <div className='Main'>
      <h1>Age Calculator</h1>
      <p>The Age Calculate Can Determine The Age Or Interval Between Two Dates . The Calculate Age Will Be Displayed In Years .</p>
      <div className='Body'>
        <div className='Date-Of-Birth'>
        <h2>Date Of Birth</h2>
        <input type="date" />
        <div className='btn'>
        <button>Calculate Age</button>
        <button style={{marginLeft:"20px"}}>Reset</button>
        </div>
        </div>
        <div className='Age'>
        <h2>Your Age Is :</h2>
        <h1>22</h1>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Age
