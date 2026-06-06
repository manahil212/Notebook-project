import {useState, useEffect} from "react";
import axios from "axios";
import "./App.css";

function App(){
  //1, states setup
  const [notes, setNotes] = useState([]);
  // const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const[editId, setEditId] = useState(null);

  const API_URL ="http://localhost:5000/api/notes";

  //2. fetch notes: page loag hotai hi backend sai data lenai kai liye
  useEffect(() => 
    {const fetchNotes = async () => {
      const response = await axios.get(API_URL);
      setNotes(response.data);
    }
  
    fetchNotes();
  },[])

 

  // 3.handlesubmit : naya note add kernai ya prana ko update kernai kai liye
  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!description.trim()) 
return; 
    
  
    
      if(editId){
        // apdate logic (put request)
        const response = await axios.put(`${API_URL}/${editId}` , { description})
        setNotes(notes.map((note) => (note._id === editId ? response.data : note)))
        setEditId(null);
      }else{
        // create logic(post request)
        const response = await axios.post(API_URL, { description})
        setNotes([...notes, response.data])
      }
      // inputs ko wapas khali kerna
    
      setDescription("")
    }
    
  // 4.delete note function
  const handleDelete = async (id) => {
    console.log("deletre button clicked");
    
      await axios.delete(`http://localhost:5000/api/notes/${id}`)
      setNotes(notes.filter((note) => note._id || note.id !== id));
      setDescription("")
      setEditId(null)
    }
    

// 5.edit button function (card ka data utha ker wapas input fields mai dalna)
const handleEdit =(note) =>{
  console.log( "edit button click for note:", note)
  {setDescription(note.description || "")
  setEditId(note._id)}
}
// 

// 6.UI layout app kai screen walai interface ka design
return(
  <div className = "container">
   {/* app heading */}
    <h1 className="notebook-title">Notebook</h1>

    {/* inputfield box */}
<form onSubmit = {handleSubmit} className="notebook-form">
  <input 
  type ="text"
  value ={description}
  onChange={(e) => setDescription(e.target.value)}
  placeholder ="Description"
  className ="notebook-input"
  />

<button type ="submit" className="notebook-btn">
  {editId ? "Update Note" : "Add Note"}
  </button>
  </form>
    {/* notes deisplay grid (3-3 cards ek line mai)    */}
<div className ="note">
  {Array.isArray(notes) && notes.map((note, index)=> (
<div key ={note.id ||note._id ||index} className="note-card">
  
  <div className="note-content"> 
  {/* card ki top horizontal line jo ap kai sketch mai hai */}
   <span className="line-indicator"></span>
  {/* <h3 className="note-card-title">{note.title}</h3> */}
  <p className="note-card-desc">{note.description}</p>
  </div> 

  {/* card kai center wali divider ine */}
  <hr  className="card-divider"/>
  {/* edit and delete button */}
  <div className="card-buttons">

<button 
type="button" 
onClick={() => handleEdit(note)}
className="action-btn">
      edit
</button>&nbsp;&nbsp;&nbsp;<button type="button"
 onClick={() => handleDelete(note._id|| note.id)} className="action-btn">
      delete
</button>
</div>
</div>
  ))}
  </div>
  </div>
  
)
}

export default App;

