import React from 'react'
import "./App.css";
import ThemeToggler from './components/ThemeToggler.jsx';
import ChildrenProp from './components/ChildrenProp.jsx';
import BasicProps from './components/basicProps.jsx';
import ComplexProps from './components/ComplexProps.jsx';

function Navigation (){
  const isDark = true 

  const sections = [
    {id:'basic',label: 'Basic Props', icon:''}
  ]
}


function  App () { 
  return (
    <div>
    <ThemeToggler />
    <BasicProps />
    <ChildrenProp />
    <ComplexProps />
    </div>
  )
}

export default App
