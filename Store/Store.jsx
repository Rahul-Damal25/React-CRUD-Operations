import { createContext, useState } from "react";


export const myContext =  createContext();

export function Provide({children}){

const [ admin,setAdmin] = useState({email:'',password:''})

const [login,setLogin] = useState(false)

const[student,setStudent] = useState([])
const [payment,setPayment] = useState([])
const [history,setHistory] = useState([])
const [status,setStatus] = useState([])


return(

    <myContext.Provider value={{admin,setAdmin, student, setStudent, payment, setPayment,history, setHistory,login,setLogin,status, setStatus}}> 
        {children}
    </myContext.Provider>

)
}