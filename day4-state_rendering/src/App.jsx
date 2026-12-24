import React, { useState } from 'react'
import ProductsCard from './ProductsCard';

const App = () => {

  const [products, setProducts] = useState( [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      category: "Electronics",
      price: 1999,
      image: "https://picsum.photos/seed/headphones/300/300",
      description: "Noise cancelling over-ear headphones with 30 hours battery life.",
    },
    {
      id: 2,
      name: "Smart Watch Series 5",
      category: "Electronics",
      price: 3499,
      image: "https://picsum.photos/seed/smartwatch/300/300",
      description: "Fitness tracker with heart rate monitor, SpO2 and sleep tracking.",
    },
    {
      id: 3,
      name: "Men's Cotton T-Shirt",
      category: "Clothing",
      price: 499,
      image: "https://picsum.photos/seed/tshirt/300/300",
      description: "Soft, breathable round neck t-shirt for everyday wear.",
    },
    {
      id: 4,
      name: "Slim Fit Denim Jeans",
      category: "Clothing",
      price: 1299,
      image: "https://picsum.photos/seed/jeans/300/300",
      description: "Stretchable slim fit jeans with a comfortable waistband.",
    },
    {
      id: 5,
      name: "Running Shoes",
      category: "Footwear",
      price: 2499,
      image: "https://picsum.photos/seed/shoes/300/300",
      description: "Lightweight running shoes with cushioned sole and good grip.",
    },
    {
      id: 6,
      name: "Leather Sandals",
      category: "Footwear",
      price: 899,
      image: "https://picsum.photos/seed/sandals/300/300",
      description: "Durable genuine leather sandals, perfect for casual outings.",
    },
    {
      id: 7,
      name: "Stainless Steel Water Bottle",
      category: "Home & Kitchen",
      price: 699,
      image: "https://picsum.photos/seed/bottle/300/300",
      description: "1 litre insulated bottle that keeps drinks cold for 24 hours.",
    },
    {
      id: 8,
      name: "Non-Stick Frying Pan",
      category: "Home & Kitchen",
      price: 849,
      image: "https://picsum.photos/seed/pan/300/300",
      description: "Induction friendly non-stick pan with heat resistant handle.",
    },
    {
      id: 9,
      name: "JavaScript: The Good Parts",
      category: "Books",
      price: 450,
      image: "https://picsum.photos/seed/jsbook/300/300",
      description: "A classic book to understand the best features of JavaScript.",
    },
    {
      id: 10,
      name: "Atomic Habits",
      category: "Books",
      price: 399,
      image: "https://picsum.photos/seed/habits/300/300",
      description: "Practical guide to building good habits and breaking bad ones.",
    },
    {
      id: 11,
      name: "Laptop Backpack",
      category: "Accessories",
      price: 1099,
      image: "https://picsum.photos/seed/backpack/300/300",
      description: "Water resistant 30L backpack with USB charging port.",
    },
    {
      id: 12,
      name: "Polarized Sunglasses",
      category: "Accessories",
      price: 799,
      image: "https://picsum.photos/seed/sunglasses/300/300",
      description: "UV400 protection sunglasses with a lightweight frame.",
    },
  ])

  const deleteProduct = (id) => {
    console.log("click delete", id);
    let product = products.filter((elem) => elem.id !== id)
    setProducts(product)
  }

  return (
    <div >
      {/* {products.map((product) => (
        <div>
          <h1>{product.name}</h1>
          <img src={product.image} alt="" />
        </div>

      ))} */}
      <div className='flex flex-wrap '>
        {
          products.map((product) => (
            <ProductsCard key={product.id} product={product} del={deleteProduct} />
          ))
        }
      </div>
    </div>
  )
}

export default App
