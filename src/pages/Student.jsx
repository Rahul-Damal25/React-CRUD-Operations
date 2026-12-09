import { useContext, useState } from "react";
import { myContext } from "../../Store/Store";
import { Form } from "react-bootstrap";


function AddStudent(){

   const{addStudent} =useContext(myContext)
   
   const [student,setStudent] = useState({

    image :"",
    email :"",
    phone:"",
    addmissionDate:""
   })

   function handleChange(e){
    setStudent({...student,[e.target.name]: e.target.value})
   }

   function handleSubmit(e){
   e.preventDefault();

   addStudent({...student,id: Date.now()})

   setStudent({
    image: "",
    name: "",
    email: "",
    phone: "",
    addmissionDate: ""
   })

   alert("Student addded successfully !")
   }


    return(
        <>
          <div className="add-student">

      <h2>Add New Student</h2>

      <Form onSubmit={handleSubmit}>

        <label>Student Name</label>
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange}
          placeholder="Enter Student Name"
          required
        />

        <label>Student Image URL</label>
        <input
          type="url"
          name="image"
          value={student.image}
          onChange={handleChange}
          placeholder="Enter Image URL"
          required
        />

        

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          placeholder="Enter Email"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={student.phone}
          onChange={handleChange}
          placeholder="Enter Phone Number"
          required
        />

        <label>Date of Admission</label>
        <input
          type="date"
          name="addmissionDate"
          value={student.addmissionDate}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Student</button>

      </Form>

    </div>
        
        </>
    )
}
export default AddStudent; 