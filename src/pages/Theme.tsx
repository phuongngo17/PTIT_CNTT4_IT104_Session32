import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setTheme, toggleTheme } from '../store/reducers/ReduxTheme';

export default function Theme() {
    const darkMode = useSelector((data:any) => {
        return data.theme.darkMode;
    })
    const dispath = useDispatch();
    useEffect(() => {
        const savedTheme = localStorage.getItem("darkMode");
        if (savedTheme !== null) {
            dispath(setTheme(savedTheme === "true"));
        }
    }, [dispath]);
    useEffect(() => {
        localStorage.setItem("darkMode", darkMode.toString());
    })
  return (
      <div
          style={{
              backgroundColor: darkMode ? "black" : "white",
              color: darkMode ? "white" : "black",
              padding: "20px",
              borderRadius: "8px",
              width: "300px",
          }}
      >
          <input
              type="checkbox"
              checked={darkMode}
              onChange={() => dispath(toggleTheme())}
          />
          <span style={{ marginLeft: "8px" }}>
              {darkMode ? "Tối" : "Sáng"}
          </span>
      </div>
  )
}
