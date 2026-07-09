import React from 'react'
import { Link } from 'react-router-dom'
function About() {
  return (
    <div>
      <h1>About Page</h1>
      <p>This is the about page of our React application.</p>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>Go to Home</Link>
    </div>
  )
}

export default About