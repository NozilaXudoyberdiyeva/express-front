import React from 'react'
import { jwtDecode } from 'jwt-decode'
import { useNavigate } from 'react-router-dom'


const Sidebar = () => {
    let token = localStorage.getItem("token")
   let decode = jwtDecode(token)
    console.log(decode.role);
    let nav = useNavigate()

    function logOut (){
        localStorage.removeItem("token")
        nav("/")
    }
  return (
    <div>
      <ul>
        {decode.role == "USER" ? (
          <>
            <li>Coin tarixi</li>
            <li>Uyga vazifa</li>
            <li>Natijalarim</li>
          </>
        ) : (
          <>
            <li>Guruhlar</li>
            <li>Vazifalar</li>
            <li>Uyga vazifalar</li>
            <li>Mentor Analytics</li>
            <li>Jarimalar</li>
            <li>Sinov darsi</li>
            <li>Talaba vazifalari</li>
          </>
        )}
        <li>
            <button onClick={logOut}>Log out</button>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar
