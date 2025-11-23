
import React from 'react'

function MainNavbar() {
  return (
    <div> 
<nav className="navbar navbar-expand-lg navbar-light bg-light">
  <a className="navbar-brand" to="#">Navbar</a>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon"></span>
  </button>
  <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
    <div className="navbar-nav">
      <a className="nav-link active" to="#">Home <span className="sr-only">(current)</span></a>
      <a className="nav-link" to="#">Features</a>
      <a className="nav-link" to="#">Pricing</a>
      <a className="nav-link disabled">Disabled</a>
    </div>
  </div>
</nav>
      
    </div>
  )
}

export default MainNavbar
