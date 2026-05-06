import React from 'react'
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import instance from '../utils/axios';

const Login = () => {

  let nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
   try{
    let res = await instance.post("/login", data);
    
   localStorage.setItem("token", res.data.token);
    alert("Login successful!");
    nav("/layout");
   }catch(err){
   alert(err?.response?.data?.message);
    
   }
  };

  return (
    <div>
        <h1>Log in</h1>
     <form onSubmit={handleSubmit(onSubmit)}>
             <input
               {...register("email", { required: true })}
               type="email"
               placeholder="email"
             />
             <br /> 
             {errors.email && (
               <span style={{ color: "red" }}>This field is required</span>
             )}
             <br /> 
             <input
               {...register("password", { required: true, minLength: 6 })}
               type="password"
               placeholder="password"
             />
             <br /> 
             {errors.password && (
               <span style={{ color: "red" }}>This field is required</span>
             )}
             <br />
             <p>
               Agar akkaunt bo'lsa <Link to={"/login"}>Log in</Link>
             </p>
             <button type="submit">Log in</button>
           </form>
    </div>
  );
}

export default Login
