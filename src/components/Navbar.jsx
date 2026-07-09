import React from 'react'
import { Link } from 'react-router-dom'

function Navbar(props) {
  return (
    <div className="navbar" style={{backgroundColor: 'deepskyblue', padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <ul style={{ listStyleType: 'none', display: 'flex', gap: '20px', margin: 0, padding: 0 }}>
        <li><Link to="/" style={{ textDecoration: 'none', color: 'white' }}>Home</Link></li>
        <li><Link to="/about" style={{ textDecoration: 'none', color: 'white' }}>About</Link></li>
        <li><Link to="/contact" style={{ textDecoration: 'none', color: 'white' }}>Contact</Link></li>
      </ul>
        <h6 style={{ color: '#333' }}>{props.name}</h6>
    </div>
  )
}

export default Navbar