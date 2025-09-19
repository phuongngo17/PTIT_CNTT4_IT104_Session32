import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function RandomNumber() {
  const result = useSelector((data: any) => {
    return data.random.ranDomNumber;
  })
  const dispath = useDispatch();
  const handleGenerate = () => {
    const randoms = Math.floor(Math.random() * 100);
    dispath({
      type: "RANDOMNUMBER",
      payload:randoms
    });
  }
  return (
    <div>
      <ul>
        {result.map((item: any, index: number) => {
          return <li key={index}>{item}</li>
        })}
      </ul>
      <button onClick={handleGenerate}>Generate Random Number</button>
    </div>
  )
}
