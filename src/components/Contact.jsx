import React from 'react'
import { Link } from 'react-router-dom'
function Contact() {
  return (
    <div>
      <h1>Contact Page</h1>
      <p>This is the contact page of our React application.</p>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>Go to Home</Link>
    </div>
  )
}

export default Contact