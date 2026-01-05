import React, { useEffect, useState } from 'react'
import './todolist.css'
import './responsive.css'

const Todolist = () => {

  //RETREIVING DATA FROM LOCAL STORAGE 
  const getDataLocalStorage = () => {
        const lists = JSON.parse(localStorage.getItem('todolistapp')); 
          if(lists){
            return lists;
          }
          else {
            return [];
          } 
  };  

  const [data, setData] = useState('');
  const [items , setItems] = useState(() => getDataLocalStorage());
  const [editItemIndex, seteditItemIndex] = useState(null);
  const [toggleButton, setToggleButton] = useState(false);

  //UPDATING TODO DATA FUNCTION
  const getData= ()=> {
    if(!data.trim()) {
      alert('Please Write Todo First !!');
      re
    }
    //for edited items 
    else if (data && toggleButton ){
      setItems(items.map((currElem)=>{
        if(currElem.id === editItemIndex){
          return {id: currElem.id, name : data};
        }
        return currElem;
      }))
      setToggleButton(false);
      setData('');
    }
    else {
      const uniqueData = {
        id : new Date().getTime().toString(),
        name : data
      }
      setItems([...items,uniqueData]);
      setData('');
    }
  }

  //EDIT ITEMS FUNCTION

  const editItems = (id) => {
    const currentEditedItem = items.find((currElem)=> {
      return currElem.id === id;
    })
    setData(currentEditedItem.name);
    seteditItemIndex(id);
    setToggleButton(true);
  }

  // DELETE ITEMS FUNCTION
  const deleteItem = (id)=> {

    if (id === editItemIndex) {
    setToggleButton(false);
    setData('');
    seteditItemIndex(null);
    }

    const afterDeletedItems = items.filter((currElem)=>{
      return currElem.id !== id;
    })
    setItems(afterDeletedItems);
  }

  //ADDING DATA TO LOCAL STORAGE
  useEffect(()=> {
    localStorage.setItem('todolistapp', JSON.stringify(items))
  }, [items]);

  
  return (
    <>
      <div className="maindiv">
        <div className="innermaindiv">
          <div className="heading"><h2>📝 Notes Taker</h2></div>
          <form className="addtodo-input" onSubmit={(e) => {e.preventDefault(); getData();}}>
            <input type="text" id="inputtodofield" placeholder="Add a task..." value={data} onChange={(event)=> setData(event.target.value)} />

            {
              toggleButton ? <button type="submit" className="addtaskbutton" ><i className="fa-solid fa-check editItembutton"></i></button> 
              : <button type="submit" className="addtaskbutton" >Add!</button>
            }

          </form>

          <div className="list">
            {
              items.map((currElem)=> {
                return (
            <div className="listitem" key={currElem.id}>
              <p>{currElem.name}</p>
              <div className="listitemedit">
                <button className="editbutton roundbtn" type="button" onClick={()=>editItems(currElem.id)}>
                  <i className="fa-solid fa-pen-to-square"></i>
                </button>
                <button className="deletebutton roundbtn" type="button" onClick={()=> deleteItem(currElem.id)}>
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            </div>
                )
              })
            }
          </div>  
          <a id='github' href="https://github.com/Saurabhm000" target='blank'>Github- Saurabhm000</a>
        </div>
      </div>
    </>
  )
}

export default Todolist
