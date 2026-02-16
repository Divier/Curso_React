import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

// import { HooksApp } from './HooksApp';
// import { TrafficLight } from './01-useState/TrafficLight';
// import { TrafficLightWithEffect } from './02-useEffect/TrafficLightWithEffect';
// import { TrafficLightWithHook } from './02-useEffect/TrafficLightWithHook';
// import { PokemonPage } from './03-examples/PokemonPage';
// import { FocusScreen } from './04-useRef/FocusScreen';
// import { TasksAppWithOutReducer } from './05-useReducer/TasksAppWithOutReducer';
import { TasksAppWithReducer } from './05-useReducer/TaskAppWithReducer';
import { ScrambleWords } from './05-useReducer/ScrambleWordsUseState';


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* <HooksApp /> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <TrafficLightWithHook /> */}
    {/* <PokemonPage /> */}
    {/* <FocusScreen /> */}
    {/* <TasksAppWithOutReducer /> */}
    {/* <TasksAppWithReducer /> */}
    <ScrambleWords />
  </React.StrictMode>,
)
