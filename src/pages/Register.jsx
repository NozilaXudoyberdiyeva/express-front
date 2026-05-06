import React from 'react'
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom'
import instance from '../utils/axios';

const Register = () => {

    let nav = useNavigate()

     const {
       register,
       handleSubmit,
       formState: { errors },
     } = useForm();

     const onSubmit = async (data) => {
        try{
         await instance.post("/register", data)
        alert("User registered!")
        nav("/home")
        }catch(err){
          alert(err?.response?.data?.message)
        }
     };

  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("username", { required: true })}
          type="text"
          placeholder="Username"
        />
        <br /> 
        {errors.username && (
          <span style={{ color: "red" }}>This field is required</span>
        )}
        <br /> 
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
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register
