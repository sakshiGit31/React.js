import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Greeting from './Greeting'
import GreetingWithStyle from './GreetingWithStyle'
import PostListWithData from './PostListWithData'
import Dashboard from './Dashboard'
import WithAuth from './hoc/WithAuth'

const ProtectedDashboard = WithAuth(Dashboard)

function App() {
  

  return (
    <>
      <Greeting name="Sakshi Bharti"/>
      <GreetingWithStyle name="Sakshi"/>
      <PostListWithData/>
      <ProtectedDashboard/>
    </>
  )
}

export default App
