import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

export const myContext = createContext();

export function Provide({ children }) {
  const [admin, setAdmin] = useState({ email: "", password: "" });

  const [login, setLogin] = useState(false);

  const [student, setStudent] = useState([]);
  const [payment, setPayment] = useState([]);
  const [history, setHistory] = useState([]);
  const [status, setStatus] = useState([]);

  const API = "https://6af6ac38e844c7ff741b8c43.mockapi.io/student";

  async function getStudents() {
    try {
      const res = await axios.get(API);
      setStudent(res.data);
    } catch (error) {
      console.log("get student error:", error);
    }
  }

  async function addStudent(newStudent) {
    try {
      const res = await axios.post(API, newStudent);
      console.log("added student", res.data);
      getStudents();
      // alert("added succesfully")
      toast.success("Added Successfully");
    } catch (error) {
      console.log("Add student error");
    }
  }

  useEffect(() => {
    getStudents();
  }, []);

  async function updateStudent(id, updateData) {
    try {
      await axios.put(`${API}/${id}`, updateData);

      getStudents();
    } catch (error) {
      console.log("error in update time");
    }
  }

  async function deleteData(id) {
    try {
      await axios.delete(`${API}/${id}`);

      alert("deleted succssfully");
      getStudents();
    } catch (error) {
      console.log("error in delete time");
    }
  }

  return (
    <>
      <myContext.Provider
        value={{
          admin,
          setAdmin,
          student,
          setStudent,
          payment,
          setPayment,
          history,
          setHistory,
          login,
          setLogin,
          status,
          setStatus,
          addStudent,
          getStudents,
          deleteData,
          updateStudent,
        }}
      >
        {children}
      </myContext.Provider>

      <ToastContainer />
    </>
  );
}
