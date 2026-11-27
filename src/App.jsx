import { useState } from 'react'
import './App.css'

function App() {
  const [cart, setCart] = useState([])

  const products = [
    { id: 1, name: 'Shirt', price: 499, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'  },
    { id: 2, name: 'Shoes', price: 999, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
    { id: 3, name: 'Watch', price: 1499, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
  ]

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="app">
      <h1 className="title">My Shop </h1>

      {}
      <div className="products">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.img} className="card-img" />
            <h3 className="card-name">{p.name}</h3>
            <p className="card-price">₹{p.price}</p>
            <button className="add-btn" onClick={() => addToCart(p)}>
              Add to Cart
            </button>
            <button className="remove-btn"onClick={() => {
                const newCart = cart.filter(item => item.id !== p.id)
                setCart(newCart)
              }}
            >
              Remove
            </button>
            
          </div>
        ))}
      </div>

      {}
      <div className="cart">
        <h2 className="cart-title">Cart ({cart.length})</h2>
        {cart.length === 0 ? (
          <p className="empty">Cart is empty </p>
        ) : (
          <>
            {cart.map((item, index) => (
              <p key={index} className="cart-item">
                {item.name} - ₹{item.price}
              </p>
            ))}
            <h3 className="total">Total: ₹{total}</h3>
          </>
        )}
      </div>
    </div>
  )
}

export default App