import React,{ useEffect, useState } from "react";
import axios from "axios";
const StudentTable=()=>
{
    const[students,setStudents]=useState([]);
    const[page,setPage]=useState(0);
    const[size]=useState(5);
    const[sortBy,setSortBy]=useState("id");
    const[direction,setDirection]=useState("asc");
    const[totalPages,setTotalPages]=useState(0);
    //from states
    const[newStudent,setNewStudent]=useState({
        name:"",
        age:"",
        marks:"",
    });
   //Edit states
   const[editingStudent,setEditingStudent]=useState(null);
   const fetchStudents=async()=>{
    try{
        const res=await axios.get("http://localhost:7777/students",
            {
                params:{page,size,sortBy,direction}
            }
        );
        setStudents(res.data.content);
        setTotalPages(res.data.totalPages);
    }
    catch(error)
    {
       console.error("Error fetching students",error);
    } 
   };
   useEffect(()=>
{
    fetchStudents();

},[page,sortBy,direction]);
const handleSortChange=(e)=>{
    setSortBy(e.target.value);
};
const toggleDirection=()=>{
    setDirection(direction==="asc"?"desc":"asc");
};
//Handle form input
const handleChange=(e)=>
{
    const{name,value}=e.target;
    if(editingStudent)
    {
        setEditingStudent({ ...editingStudent,[name]:value});
    }
    else{
        setNewStudent({ ...newStudent,[name]:value});
    }

};
//submit new Student
const handleSubmit=async(e)=>{
    e.preventDefault();
    try{
        if(editingStudent)
        {
            //update
            await axios.put(`http://localhost:7777/students/${editingStudent.id}`,

                editingStudent
            );
            setEditingStudent(null);
        }
        else
        {
            //add
            await axios.post("http://localhost:7777/students",newStudent);
            setNewStudent({name: "",age: "",marks: ""});
        }
        fetchStudents();
    }
    catch(error)
    {
        console.error("Error savings Students",error);
    }
};
  //delete student
  const handleDelete=async(id)=>{
    try{
        await axios.delete(`http://localhost:7777/students/${id}`);
        fetchStudents();
    }
    catch(error)
    {
         console.error("Error delete Students",error);
    }
};
    //Edit Student
    const handleEdit=(student)=>{
          setEditingStudent(student);
    };
  return(
    <div>
        <h2>{editingStudent?"Edit Student":"Add Student"}</h2>
        <form
            onSubmit={handleSubmit}
            style={{
                marginBottom:"20px",
                padding:"10px",
                border:"1px solid #ccc",
                borderRadius:"5px",
                width:"300px"
            }}
          >
            <div>
                <label>Name: </label>
                <input
                   type="text"
                   name="name"
                   value={editingStudent?editingStudent.name:newStudent.name}
                   onChange={handleChange}
                   required/>
            </div>
            <div>
                <label>Age: </label>
                <input
                   type="number"
                   name="age"
                   value={editingStudent?editingStudent.age:newStudent.age}
                   onChange={handleChange}
                   required/>
            </div>
            <div>
                <label>Marks: </label>
                <input
                   type="number"
                   name="marks"
                   value={editingStudent?editingStudent.marks:newStudent.marks}
                   onChange={handleChange}
                   required/>
            </div>


            <button type="submit" style={{marginTop:"10px"}}>
                {
                    editingStudent?"update Student":"add Student"
                }
            </button>
           {
            editingStudent &&(
                <button 
                type="button"
                onClick={()=>setEditingStudent(null)}
                style={{marginLeft: "10px"}}>
                    cancel

                </button>
            )
        }   
        </form>

        <h2>Student List</h2>
        <div style={{marginBottom:"15px"}}>
            <label>Sort By:</label>
            <select value={sortBy} onChange={handleSortChange}>
                <option value="id">Id</option>
                <option value="name">Name</option>
                <option value="age">Age</option>
                <option value="marks">Marks</option>

            </select>
            <button onClick={toggleDirection} style={{marginLeft:"10px"}}>
                {direction === "asc"?"asceding":"desc"}
            </button>
        </div>
        <table border="1" cellPadding="8" style={{borderCollapse:"collapse"}}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>AGE</th>
                    <th>MARKS</th>
                    <th>ACTIONS</th>
                </tr>
            </thead>
            <tbody>
                {students.length>0?(
                    students.map((student)=>(
                        <tr key={student.id}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.age}</td>
                            <td>{student.marks}</td>
                            <td>
                                <button onClick={()=>handleEdit(student)}>Edit</button>
                                 <button onClick={()=>handleDelete(student.id)}
                                    style={{marginLeft:"10px",color:"red"}}>Delete</button>
                            </td>
                            
                        </tr>
                    )
                    )):(
                        <tr>
                            <td colSpan="5">No students Found</td>
                        </tr>
                    )}
                     </tbody>
        </table>
        <div style={{marginTop:"15px"}}>
            <button
             onClick={()=>setPage((p)=>Math.max(p-1,0))}
            disabled={page === 0}
            >
             Prev
            </button>
            <span style={{margin:"0 10px"}}>
                Page{page+1}of {totalPages}
            </span>
            <button
             onClick={()=>setPage((p)=>(p+1<totalPages?p+1:p))}
             disabled={page+1>=totalPages}>
                Next
            </button>

        </div>
    </div>
  );






};
export default StudentTable