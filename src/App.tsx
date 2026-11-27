import React, { useState } from 'react'
import './App.css'

function App() {

  const [currentFormData, setCurrentFormData] = useState();

  

  function SendFormData(event : React.SubmitEvent<HTMLFormElement>){
    event.preventDefault();

    console.log("Stuffies sent :3");
  }


  return (
    <main>
      <form onSubmit={SendFormData}>
        
        <label htmlFor='Name'>Name: </label>
        <input type='text' id='Name' />

        <label htmlFor='Race'>Race: </label>
        <select id='Race'>
          <option value="" selected>Select</option>
          <option value="elf">Elf</option>
          <option value="dwarf">Dwarf</option>
          <option value="human">Human</option>
          <option value="orc">Orc</option>
          <option value="cd">Chaos Daemon</option>
        </select>

        <label htmlFor='Class'>Class:</label>
        <select id='Class'>
          <option value="" selected>Select</option>
          <option value="wc">Witch hunter</option>
          <option value="con">Chosen of Nurgle</option>
          <option value="bw">Bright wizard</option>
          <option value="wpos">Warrior priest of Sigmar</option>
        </select>

        <label htmlFor='Level'>Level: </label>
        <input type='number' id='Level' />

        <label htmlFor='Lore'>Lore: </label>
        <textarea id='Lore'></textarea>

        <label htmlFor='Public'>Is character public?: </label>
        <input type='checkbox' id='Public'></input>

        <input type='submit' value="Submit character" />
      </form>
    </main>
  )
}

export default App
