// toolbar.js
import { useState } from 'react';
import { DraggableNode } from './draggableNode';
import { Sun, Moon, Settings } from 'lucide-react';
import { Button } from './components/button';

export const PipelineToolbar = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [settings, setSetting] = useState(false)
  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle("dark")
  }
  const toggleSetting = () => {
    setSetting(!settings)
    document.getElementById("setting").classList.toggle("invisible")

  }
  return (
    <div className='cursor-grab w-screen bg-transparent p-2.5 z-10 absolute flex items-center justify-between'>
      <div className='m-3.5 flex flex-wrap gap-2.5'>
        <DraggableNode type='customInput' label='Input' />
        <DraggableNode type='llm' label='LLM' />
        <DraggableNode type='customOutput' label='Output' />
        <DraggableNode type='text' label='Text' />
        <DraggableNode type='textArea' label='Text Area' />
      </div>
      <div className='flex m-3.5 gap-2.5'>
        <Button onClick={toggleSetting}>
          <Settings size={16} strokeWidth={3} />
        </Button>
        <Button onClick={toggleDarkMode}>
          {darkMode ?
            <Sun size={16} strokeWidth={3} /> :
            <Moon size={16} strokeWidth={3} />}
        </Button>
      </div>
    </div>
  );
};
