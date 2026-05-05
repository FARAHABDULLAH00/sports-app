import React, { useState } from "react"
import { Link, Route, Routes, useLocation } from "react-router-dom"
import "./App.css"

function Home() {
  const products = [
    { name: "Football", category: "Ball", brand: "Nike", price: 30 },
    { name: "Basketball", category: "Ball", brand: "Spalding", price: 40 },
    { name: "Running Shoes", category: "Shoes", brand: "Adidas", price: 120 },
    { name: "Gym Bag", category: "Accessories", brand: "Puma", price: 60 },
    { name: "Tennis Racket", category: "Racket", brand: "Wilson", price: 150 },
    { name: "Baseball Cap", category: "Accessories", brand: "Puma", price: 18 },
    { name: "Yoga Mat", category: "Fitness", brand: "Reebok", price: 35 },
    { name: "Boxing Gloves", category: "Fitness", brand: "Everlast", price: 55 },
    { name: "Water Bottle", category: "Accessories", brand: "Adidas", price: 20 },
    { name: "Sports Watch", category: "Electronics", brand: "Garmin", price: 200 },
  ]

  const [list, setList] = useState(products)
  const [query, setQuery] = useState("")
  const [sortBy, setSortBy] = useState("ascending")

  const handleSearch = (e) => {
    const value = e.target.value
    setQuery(value)

    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(value.toLowerCase())
    )

    setList(filtered)
  }

  return (
    <main className="page">
      <h1>Sports Products</h1>

      <div className="controls">
        <input
          type="search"
          placeholder="Search by product..."
          value={query}
          onChange={handleSearch}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="ascending">Ascending</option>
          <option value="descending">Descending</option>
        </select>
      </div>

      <div className="grid">
        {[...list]
          .sort((a, b) =>
            sortBy === "ascending"
              ? a.name.localeCompare(b.name)
              : b.name.localeCompare(a.name)
          )
          .map((product, index) => (
            <div className="card" key={index}>
              <h2>{product.name}</h2>
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Brand:</strong> {product.brand}</p>
              <p><strong>Price:</strong> ${product.price}</p>
            </div>
          ))}
      </div>
    </main>
  )
}

function Login() {
  return (
    <main className="page form-page">
      <h1>Login</h1>
      <form className="form">
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="button">Login</button>
      </form>
    </main>
  )
}

function Register() {
  return (
    <main className="page form-page">
      <h1>Register</h1>
      <form className="form">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="button">Register</button>
      </form>
    </main>
  )
}

function About() {
  return (
    <main className="page">
      <h1>About Our Team</h1>
      <p>
        This project is a React front-end application for displaying,
        searching, and sorting sports products.
      </p>
    </main>
  )
}

function NotFound() {
  return <h1 className="page">404 Page Not Found</h1>
}

function App() {
  const location = useLocation()

  return (
    <>
      <nav className="navbar">
        <h2>Sports Store</h2>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/register">Register</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </nav>

      {location.state && <p>{location.state}</p>}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App