import React from 'react'
import Student from './pages/Student'
import Profile from './pages/Profile'
import ListUser from './pages/ListUser'
import Counter from './pages/Counter'
import RandomNumber from './pages/RandomNumber'
import ChangeState from './pages/ChangeState'
import Theme from './pages/Theme'
import Login from './pages/Login'
import Register from './pages/Register'
import Logins from './pages/Logins'
export default function App() {
  return (
    <div>
      
      {/* <Student></Student> */}
      <Profile></Profile>
      <ListUser></ListUser>
      <Counter></Counter>
      <RandomNumber></RandomNumber>
      <ChangeState></ChangeState>
      <Theme></Theme>
      <Login></Login>
      <Register></Register>
      <Logins></Logins>
    </div>
  )
}
