import { useState } from "react"


function App() {
  
  const [ count , setcount ] = useState(0)

  return (
    <>
      
      <div className="text-center mt-20">

      <h1 className="text-5xl "> {count} </h1>
      
       <button className="bg-green-500 m-5 p-4 text-amber-50" onClick={() => setcount(() => count +1)}> incress button </button>
       <button className=" bg-red-500 m-5 p-4 text-amber-50 " onClick={() => setcount(() => count -1)}>decress button </button>

      </div>


    </>
  )
}

export default App
