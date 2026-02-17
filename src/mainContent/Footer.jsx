import React from "react";
// import "./Footer.css";

function Footer() {
  return (
    <div
      style={{
        backgroundColor: "#000",
        justifyContent: "center",
        alignContent: "center",
        position: "relative",
        width: "100%",
        height: "70px",
        margin: "auto",
        paddingTop: "10px",
        paddingBottom: "10px",
      }}
    >
      <p
        style={{
          textAlign: "center",
          color: "#fff",
          fontSize: "large",
          padding: "10px",
        }}
      >
        Copyright © 2025 AdClock Services Pvt. Ltd. All Rights Reserved.
      </p>
    </div>
  );
}

export default Footer;
