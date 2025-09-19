import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function ChangeState() {
  const company = useSelector((data: any) => {
    return data.changecompany.company;
  })
  const dispath = useDispatch();
  const handleState = () => {
    dispath({
      type:"CHANGE"
    })
  }
  return (
    <div>
      <h2>{company}</h2>
      <button onClick={handleState}>Change State</button>
    </div>
  )
}
