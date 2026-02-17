import React from "react";
// import "./NavBar.css";

function NavBar() {
  return (
    <nav class="navbar navbar-expand-lg bg-body-tertiary" style={{justifyContent : "space-between" , }}>
      <div class="container-fluid">
        <a class="navbar-brand" href="#">
          <img
            src="https://adclock.in/wp-content/uploads/2023/10/Colored-Black-1-e1696714392792.png"
            alt="Bootstrap"
            width="100%"
            height="40"
          />
        </a>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
          <div class="navbar-nav navbar">
            <a class="nav-link active" aria-current="page" href="/">
              Home
            </a>
            <a class="nav-link" href="/aboutus">
              About Us
            </a>
            <a class="nav-link" href="/services">
              Services
            </a>

             <a class="nav-link" href="/contact">
              Contact Us
            </a>

             <a class="nav-link" href="/testimonials">
              Testimonials 
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
