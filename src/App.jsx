import { Suspense } from "react"
import Countries from "./components/Countries/Countries"
import './App.css'


const countriesPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res=> res.json())


function App() { 

  return (
    <div>
     <Suspense fallback={<h3>Waiting for Loading...</h3>}>
        <Countries countriesPromise={countriesPromise}/>
     </Suspense>
    </div>
  )
}

export default App
