import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

export default function Counter() {
    const result:any = useSelector(data => {
        console.log("data",data);
        return data;
    })
    const dispath = useDispatch();
    const increase = () => {
        dispath({
            type:"INCREMENT"
        })
    }
    const decrease = () => {
        dispath({
            type:"REDUCE"
        })
    }
  return (
    <div>
          <h1>Ứng dụng Counter</h1>
          <p>giá trị counter:{result.count}</p>
          <button onClick={increase}>Tăng</button>
          <button onClick={decrease}>giảm</button>
    </div>
  )
}
