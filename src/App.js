
import Header from './Header';
import Content from './Content';
import Footer from './Footer';
import AddItem from './AddItem';
import SearchItem from './SearchItem';
import apiRequest from './apiRequest';

import { useState, useEffect} from 'react';


function App() {
 
  const API_URL = 'http://localhost:3500/items'

  const [items, setItems] = useState(JSON.parse(localStorage.getItem('shoppinglist')) || []);
  //putting || [] because if there was no 'shoppinglist' before(loading the application for the first time or clearing the local Storage) then the filter would run on null which would give an error

  const [newItem, setNewItem] = useState('')//to add a new item to list
  const [isLoading, setIsLoading] = useState(true);
    
  //  useEffect(()=>{
  //    localStorage.setItem('shoppinglist', JSON.stringify(items));
  // },[items]); // no need for this as we are now fetching data from json-server


  const [search, setSearch] = useState('')
  const [fetchError, setFetchError] = useState(null);

  useEffect(()=>{
    const fetchItems = async () => {
      try{
        const response = await fetch(API_URL);
        if(!response.ok) throw Error('Did not receive expected data')
        const listItems = await response.json();
        // console.log(listItems);
        setItems(listItems);
        setFetchError(null)
      }
      catch(err)
      {
        console.log(err.message);
        setFetchError(err.message)
      }
      finally{setIsLoading(false)}
    }
      setTimeout(()=>{(async () => await fetchItems())();},2000)
    
  },[])

  

    const addItem = async (item) =>{
     const id = items.length ? Number(items[items.length - 1].id) + 1 : 1;
      const myNewItem = {id,checked:false, item};
      const listItems = [...items, myNewItem]
      setItems(listItems)
      //updating the api server with new item data
      const postOptions = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(myNewItem)

      }
      const result = await apiRequest(API_URL, postOptions)
      if(result) setFetchError(result);
    }

    const handleCheck = async (id) =>{
      const listItems = items.map((item) => item.id === id? {...item, checked: !item.checked}:item);
     setItems(listItems)

     const myItem = listItems.filter((item) => item.id === id);
     const updateOptions = {
      method: 'PATCH',
      headers:{
        'Content-Type':'application/json'
      },
      body: JSON.stringify({checked: myItem[0].checked})
     };

     const reqUrl = `${API_URL}/${id}`;
     const result = await apiRequest(reqUrl, updateOptions);
     if(result) setFetchError(result);
    }

    const handleDelete = async (id) =>{
      const listItems = items.filter((item) =>(
        item.id !== id)
      )
     setItems(listItems);

     const deleteOptions = {method:'DELETE'};
     const reqUrl = `${API_URL}/${id}`;
     const result = await apiRequest(reqUrl, deleteOptions);
     if(result) setFetchError(result);

    }

    const handleSubmit = (e) => {
     e.preventDefault();
     if(!newItem) return;
        addItem(newItem);
     setNewItem('');
    }

  return (
    <div className="App">
      
      <Header title="Grocery List"/>
        <AddItem 
         newItem = {newItem}
         setNewItem = {setNewItem}
         handleSubmit ={handleSubmit}
      />
      <SearchItem
      search={search}
      setSearch={setSearch}
      />
    {/* // Filters the items array based on the 'search' string.
// It checks if the 'item' name (converted to lowercase) includes
// the 'search' string (also converted to lowercase) for a case-insensitive search.
// The `includes()` method checks if the search term exists as a substring within the item name. */}
<main>
  {isLoading && <p>Loading Items...</p>}
  {fetchError && <p style={{color: "red"}}>{`Error : ${fetchError}`}</p>}
      {!isLoading && !fetchError && <Content items={items.filter(item =>(item.item).toLowerCase().includes
          (search.toLowerCase()))}
          
                    handleCheck={handleCheck}
                    handleDelete={handleDelete}
          />}
      </main>
      <Footer length={items.length}/>
      
    </div>
  );
}

export default App;
