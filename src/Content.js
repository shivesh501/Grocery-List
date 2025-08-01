import React from 'react'

import ItemList from './ItemList'
const Content = ({items, handleCheck, handleDelete}) => {
    
    // const [count, setCount] = useState(0);
/*
  const handleNameChange = ()=>{
    let names = ["Ralphie", "Maisie", "Hachi"]
     let index = Math.floor(Math.random() * 3);
     setName(names[index]);
  } ;
 const handleClick = () =>{ 
  setCount(count+1)
  setCount(count+1)
  console.log(count);
 }
 const handleClick2 = (name) =>{
  setCount(count + 1)
  console.log(count);
};
*/

 
 
 return (
    <>
      {/* <p onDoubleClick={handleClick}>
        Hello {name}!
      </p>
      <button onClick={handleNameChange}>Change Name</button>
      <button onClick={handleClick}>Click It</button>
      <button onClick={handleClick2}>Click It</button> */}
      
      {items.length?(
        <ItemList 
        items={items} 
        handleCheck={handleCheck} 
        handleDelete={handleDelete}/>
      ):(
      <p style={{marginTop: '2rem'}}>Your list is Empty</p>
      )
      }

    </>
  )
}

export default Content
