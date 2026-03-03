import './App.css'
import { useState, useEffect } from 'react'

function App() {

  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://silver-space-chainsaw-4jwxwg7jx9jjf7vxw-5000.app.github.dev/books")
        const result = await response.json()
        setBooks(result.books)
      } catch (err) {
        console.log(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Filter Search
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )

  // Add to cart
  const handleAddToCart = (title) => {
    setCartCount(cartCount + 1)
    alert(`${title} added to cart!`)
  }

  return (
    <div>

      {/* Navbar */}
      <header className="navbar">
        <h1>Disney Ebook</h1>

        <div className="nav-right">
          <input
            type="text"
            placeholder="Search books..."
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="cart">
            🛒 Cart: {cartCount}
          </div>
        </div>
      </header>

      {/* Content */}
      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <div className="book-container">
          {filteredBooks.map(b => (
            <div className="book-card" key={b.id}>
              <img src={b.image_url} alt={b.title} />
              <h3>{b.title}</h3>
              <p>{b.author}</p>
              <p className="price">${b.price}</p>

              <div className="button-group">
                <button
                  className="detail-btn"
                  onClick={() =>
                    alert(
                      `Title: ${b.title}\nAuthor: ${b.author}\nPrice: $${b.price}`
                    )
                  }
                >
                  View Detail
                </button>

                <button
                  className="cart-btn"
                  onClick={() => handleAddToCart(b.title)}
                >
                  Add to Cart
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default App