import React, { useEffect, useState } from 'react'
import instance from '../utils/axios'

const Home = () => {

  let [products, setProducts] = useState([])

  useEffect(() => {
    instance.get("/products").then((res) => {
      setProducts(res.data);
    })
  }, [])

  return (
    <div>
      {products.map((product) => (
        <div key={product._id}>
          <img src={product.img} alt="" />
          <h1>{product.title}</h1>
          <p>{product.price}</p>
          <p>{product.color}</p>
        </div>
      ))}
    </div>
  )
}

export default Home
