import React from 'react'

function sample() {
const[count,setcount]=useState(0);
  function handle(){
    setcount(count+10);
  }
  return (
    <div>
      <button onClick={handle}>click</button>
      <p>{count}</p>
    </div>
  )
}

export default sample