import React from 'react'

function Products() {
    const products = [
        { id: 1, title: 'Iphone 18', description: 'iphone 18 pro max', price: 900, image: 'https://www.apple.com/v/iphone-18-pro-max/b/images/overview/hero/hero_static__e9x1x8smkq2a_large.jpg' },
       
    ];
  return (
    <main className="mx-auto w-full max-w-6xl flex-1  px-4 py-8">
      <h1>Products</h1>
     
        {products.map((product) => (
          <div key={product.id}>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            
          </div>
        ))}
      
    </main>
  )
}

export default Products