import { useState } from 'react'

import './App.css'



function App() {
const[text,settext]=useState("");
const[list,setlist]=useState([]);
 const [edtindex, setEdtindex] = useState();
 const [isModalOpen, setModalOpen] = useState(false);
 const [editText, setEditText] = useState('');

  

const add =() =>{
  if(text.length==0){
    alert("enter the text")
    return
  }
  let newlist=[...list,text]
     setlist(newlist);
     settext(""); 

}



 const edit = (items,index) => 
    {
      setEdtindex(index)
      setEditText(items)
      setModalOpen(true)
    };
 const delect = (index) =>{
   
    
    let updatelist=[...list]
    updatelist.splice(index,1)
    console.log(updatelist);
    
    setlist(updatelist)
  } 
  

 const handlesave=()=>{
      let updatelist=[...list]
      updatelist[edtindex]=editText
      setlist(updatelist)
      setModalOpen(false)
    }
    


  return (
    <>
      <div className='h-[100vh] w-[100%] bg-gray-500 flex justify-center items-center  '>
        <div className='"w-[90%] sm:w-[40%] backdrop-blur-xl bg-gray-700 border border-white/20 p-6 rounded-2xl shadow-2xl text-gray-100"'>
          <div className='h-[60px] w-[100%] text-5xl flex justify-center'>Todo</div>

          <div className='h-[80px] w-[100%] flex items-center justify-center'>
            <input
            value={text}
              className='h-[50px] w-[400px] bg-amber-100 flex justify-center rounded-2xl px-4'
              placeholder='Add a new text'
             onChange={(e) => settext(e.target.value)}
            onKeyDown={(e)=>{
              if (e.key === "Enter") {
                add();
              }
            }
          }
            />
          </div>

          <div className='h-[50px] w-[100%] flex justify-center'>
            <button onClick={add}  className='h-[50px] w-[20%] bg-blue-950 text-white rounded-2xl'>
              Add
            </button>
          </div>

          <div className='h-[60px] w-[100%] flex justify-center items-center text-5xl'>
            Task List
          </div>
          <div className='h-[250px] overflow-scroll thin-scrollbar'>

          {list.map(( items,index)=>(
            <div key={index}  className='h-[70px] flex items-center w-[100%] justify-between px-4'>
             <p className='flex-1 break-words w-[100px]'>{items}</p>
              <div className='flex flex-col'>
                <button onClick={()=>edit(items,index)}   className='text-teal-100 font-bold h-[30px] w-[50px]'>
                  Edit
                </button>
                <button  onClick={()=>delect(index)}  className='text-teal-100 font-bold h-[30px] w-[50px]'>
                  Delete
                </button>
                
              </div>
            </div>
            
          ))}
</div>
        </div>
      </div>
       {isModalOpen && (
 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-80 shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Edit Todo</h2>
             <input
              type="text"
              className="w-full border border-gray-300 p-2 rounded mb-4"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e)=>{
                 if (e.key === "Enter") {
                handlesave();
              }
            }
              }
            />

            <div className="flex justify-end space-x-2">
              <button onClick={()=>setModalOpen(false)}
                className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
               onClick={()=>handlesave()}

                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Save
              </button>
            </div>
          </div>
        </div>
       )}
    </>
  );
}


export default App;
