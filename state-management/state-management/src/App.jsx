import { useState } from 'react'
import Counter from './components/Button.jsx'
import Welcome from './components/handler.jsx'
import Greet from './components/handler1.jsx'
import FormExample from './components/formHandler.jsx'
import ToggleMessage from './components/handler2.jsx'
import Users from './components/fetchapi.jsx';
import EffectExample from './components/Effect1.jsx';

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Counter/>
      <Welcome/>
      <Greet/>
      <FormExample/>
      <ToggleMessage/>
      <Users/>
      <EffectExample/>
    </>
  );
}