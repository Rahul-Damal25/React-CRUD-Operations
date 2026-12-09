import { useContext, useState } from "react";
import { myContext } from "../../Store/Store";
import "./Studentlist.css"
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

function Studentlist() {
  const { student,addStudent,updateStudent,deleteData} = useContext(myContext);

 
   const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [edit,setEdit] = useState(false)
  const[editId,setEditId] = useState(null)

   const[formdata,setFormData] = useState({
    image:"",
    name:'',
    email:'',
    phone:'',
    admissionDate:''
   })

   

   function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formdata,
      [name]: value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await addStudent(formdata);

    setFormData({
      image: "",
      name: "",
      email: "",
      phone: "",
      admissionDate: "",
    });

    setShow(false);
  }

  function handleEdit(item){
    setEditId(item.id);

    setFormData({
      image: item.image || "",
      name: item.name || "",
      email: item.email || "",
      phone: item.phone || "",
      admissionDate: item.admissionDate || "",
    });
    setEdit(true)

  }

  async function handelUpdate(e){
    e.preventDefault()

    updateStudent(editId,formdata);

    setEdit(false);
    setEditId(null);

    setFormData({
      image : "",
      name:"",
      email: "",
      phone: "",
      admissionDate:""
    })


  }



  return (
    <>
     <div className="student-page">

  <div className="student-header">
    <h2>Students List</h2>

    <button className="add-student-btn" onClick={()=>setShow(true)}>
      ADD NEW STUDENT
    </button>
  </div>

 <div className="table-container">
   <table className="student-table">
    <thead>
      <tr>
        <th>Image</th>
        <th>Name</th>
        <th>Email</th>
        <th>Phone</th>
        <th>Admission Date</th>
        <th style={{textAlign:'center'}}>Action</th>
      </tr>
    </thead>

    <tbody>
      {student.map((item) => {
        return (
          <tr key={item.id}>
            <td>
              <img
                src={item.image}
                alt={item.name}
                className="student-img"
              />
            </td>

            <td>{item.name}</td>
            <td>{item.email}</td>
            <td>{item.phone}</td>
            <td>{item.admissionDate}</td>
            <td className="buttons"><Button variant="warning" size="sm" onClick={()=>handleEdit(item)} >Edit</Button><Button variant="danger" size="sm" className="ms-2" onClick={()=>deleteData(item.id)}>Delete</Button></td>
          </tr>
        );
      })}
    </tbody>
  </table>
  
 </div>

        {/* add student */}

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add new student</Modal.Title>
        </Modal.Header>
        <Modal.Body>

         <Form className="form" onSubmit={handleSubmit}>

         

            <Form.Group className="mb-3">
              <Form.Label>Student Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formdata.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

               <Form.Group className="mb-3">
              <Form.Label>Student Image URL</Form.Label>
              <Form.Control
                type="text"
                name="image"
                value={formdata.image}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formdata.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={formdata.phone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Admission Date</Form.Label>
              <Form.Control
                type="date"
                name="admissionDate"
                value={formdata.admissionDate}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Button type="submit" className="add-student-btn">
              Add Student
            </Button>

          </Form>
        </Modal.Body>
       
      </Modal>
    
      
      {/* edit student */}


        <Modal show={edit} onHide={()=>setEdit(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Student</Modal.Title>
        </Modal.Header>
        <Modal.Body>

         <Form onSubmit={handelUpdate}>

            <Form.Group className="mb-3">
              <Form.Label>Student Image URL</Form.Label>
              <Form.Control
                type="text"
                name="image"
                value={formdata.image}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Student Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={formdata.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formdata.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={formdata.phone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Admission Date</Form.Label>
              <Form.Control
                type="date"
                name="admissionDate"
                value={formdata.admissionDate}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Button type="submit" className="add-student-btn">
              Update Student
            </Button>

          </Form>
        </Modal.Body>
       
      </Modal>






</div>
    </>
  );
}
export default Studentlist;
