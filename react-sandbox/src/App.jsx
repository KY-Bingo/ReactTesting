// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

import { useState } from "react";
import { DestructuredStudent, Student, DefaultButton, LinkButton, RenderLaptops } from "./student";

function App() {
  // variables and suhc are always recreated everytime we call this item

  const [count, setCount] = useState(0)
  const legionLaptop = {
    brand: "Lenovo",
    model: "Legion Pro 5i",
    cpu: "Intel Core i7",
    gpu: "NVIDIA RTX 4070",
    ram: "32GB DDR5",
    storage: "1TB SSD",
    price: 1699,
    inStock: true,
  };
  const f1URL = "https://www.racetrackmasters.com/wp-content/uploads/2025/04/Max-Verstappen-Japanese-Grand-Prix-pole-2025.webp"

  return (
    <>
      <h1>Title of my react thing</h1>
      <p>This is a test</p>
      <button onClick={()=> setCount(count+1)}></button>
      <p>Items: {count}</p>
      <circle>hi</circle>
      <h1 className = "yourDumbDingo" style = {{color: 'red', border: 'green'}}>Test title</h1>
      <svg>
        <circle cx="25" cy="75" r="20" stroke="green" stroke-width="2" />
      </svg>
      <form>
        <input type="text"/>
      </form>
      <section className = "`${laptopDisplay}`">
        <h1>{legionLaptop.brand}: {legionLaptop.model}</h1>
        <ol>
          <li>CPU: {legionLaptop.cpu}</li>
          <li>GPU: {legionLaptop.gpu}</li>
          <li>Amount of RAM: {legionLaptop.ram}</li>
          <li>Amount of Storage: {legionLaptop.storage}</li>
          <li>Price: ${legionLaptop.price}USD</li>
          <img src = {f1URL} alt = "Max Verstappen Suzuka 2025 pole"></img>
        </ol>  
      </section>
      <Student name = "Gerome">
        <h1>I am a student</h1>
        <p>I am failing all my subjects and I want pizza so let me go and find a laptop to find cheese pepperoni cheese sticks for school.</p>
      </Student>
      <DestructuredStudent name = "Jeffrey" grades = "92" condition = "happy">
        <p>This is a better version of Gerome</p>
      </DestructuredStudent>
      <DestructuredStudent/>
      <DefaultButton />
      <LinkButton url="https://www.google.com/" />
      <RenderLaptops/>
    </>
  );
}

export default App
