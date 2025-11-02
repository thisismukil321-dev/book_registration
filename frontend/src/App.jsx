import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:8080/books";

function BookApp() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", price: "" });

  // Fetch all books
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then(setBooks)
      .catch(console.error);
  }, []);

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, price: parseFloat(form.price) }),
    })
      .then((res) => res.json())
      .then((newBook) => {
        setBooks([...books, newBook]);
        setForm({ title: "", author: "", price: "" });
      })
      .catch(console.error);
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", textAlign: "center" }}>
      <h2>📚 Book List</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {books.map((b) => (
          <li key={b.bookId}>
            <strong>{b.title}</strong> by {b.author} — ${b.price}
          </li>
        ))}
      </ul>

      <h3>Add a Book</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <br /><br />
        <input
          type="text"
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          required
        />
        <br /><br />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <br /><br />
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default BookApp;
