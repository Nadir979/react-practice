
import { useState } from 'react';
import './App.css'
import Popup from './Popup'

function App() {

  const [popup, setPopup] = useState(false);
  const [editPopup, setEditPopup] = useState(false);

  return (
    <>
      <button className=' bg-gray-900' onClick={() => setPopup(true)}>
        Delete
      </button>

      <Popup
        popup={popup}
        setPopup={setPopup}
        title={'Delete'}
        description={'Are you sure you want to delete this?'}
      />
      <br></br>
      <br></br>

      <button className=' bg-gray-900' onClick={() => setEditPopup(true)}>
        Edit
      </button>

      <Popup
        popup={editPopup}
        setPopup={setEditPopup}
        title={'Edit'}
        description={'Are you sure want to edit?'}
      />
    </>
  )
}

export default App
