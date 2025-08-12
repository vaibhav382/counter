import { useState } from "react"


function App() {
  const [count, setCount] = useState(0)
  return (
    <div className="flex h-screen bg-slate-900 justify-center">
      <div className = "flex flex-col justify-center gap-1">
        <div flex-1>
          <Counter count = {count}/>
        </div>
        <div className = "flex gap-1">
          <Increase setCount={setCount}/>
          <Decrease setCount={setCount}/>
        </div>
      </div>
    </div>
  )
}

export default App

const Counter = ({count}) => {
  return (
    <div className = "bg-amber-300 rounded-xl px-4 py-2 m-1">
      { count }
    </div>
  )
}

const Increase = ({setCount}) => {
  return (
    <button className = "bg-slate-400 rounded-xl px-4 py-2 m-0.5 hover:cursor-pointer" onClick={()=>setCount((p)=>(p+1))}>Increase</button>
  )
}
const Decrease = ({setCount}) => {
  return (
    <button className = "bg-slate-400 rounded-xl px-4 py-2 m-0.5 hover:cursor-pointer" onClick={()=>setCount((p)=>(p-1))}>Decrease</button>
  )
}


