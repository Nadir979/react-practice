import { useState } from 'react';
import '../App.css'


const ChildComponent = ({ getColor }) => {

   const [activeColor, setActiveColor] = useState(null);

   const handleColorChange = (e) => {
      const { value } = e.target;
      setActiveColor(value);
      getColor(value);
   }

   // const handleKeyPress = (e) => {
   //    if (e.key === 'Backspace') {
   //       getColor("transparent");
   //    }
   // }

   return (
      <>
         <input
            className='input-box'
            type='text'
            id='input'
            aria-label='input'
            value={activeColor}
            onChange={handleColorChange}
            //   onKeyDown={handleKeyPress}
            placeholder='Enter any color'
         />
      </>
   )
}

export default ChildComponent;