import React, {useState} from 'react';
import Menu from './components/Menu';
import './styles/App.css'
import NoteItem from './components/NoteItem';
import NoteList from './components/NoteList';
import MyButton from './components/UI/button/MyButton';
import MyInput from './components/UI/input/MyInput';

function App() {
  const [notes, setNotes] = useState([
    {id: 1, title:'wash the dishes'},
    {id: 2, title:'make tea'},
    {id: 3, title:'drink tea'},
  ])

  const [note, setNote] = useState({title: ''})
  
  const addNewNote = (e) => {
    e.preventDefault()
    
    setNotes([{...note, id: Date.now()}, ...notes])
    setNote({title: ''})
  }

  return (
    <div className="App">
      <form>
        <MyInput
          value={note.title}
          onChange={e => setNote({...note, title: e.target.value})}
          type='text'
          placeholder='Enter a task'
        />
        <MyButton onClick={addNewNote}>Add task</MyButton>
      </form>
      
      {/* <Menu/> */}
      <NoteList notes={notes}/>
    </div>
  );
}

export default App;
