import React from 'react'

export default  async function Categories() {
  
  const res =  await fetch("https://ecommerce.routemisr.com/api/v1/categories")
  
  const data = await res.json()
  console.log(data);
  
    return (
      <div>
        Categories
      </div>
    )
  }