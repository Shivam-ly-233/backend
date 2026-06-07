const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// Login API using Basic Authentication
app.get("/health", (req, res) => {

    res.status(200).json({
  
      status: "UP",
  
      message: "Server is running",
  
      timestamp: new Date().toISOString()
  
    });
  
  });

// Login API using Basic Authentication

// Login API

app.post("/login", (req, res) => {

    const { username, password } = req.body;
  
    // Hardcoded credentials
  
    const validUsername = "admin";
  
    const validPassword = "password123";
  
    if (!username || !password) {
  
      return res.status(400).json({
  
        success: false,
  
        message: "Username and password are required",
  
      });
  
    }
  
    if (
  
      username === validUsername &&
  
      password === validPassword
  
    ) {
  
      return res.status(200).json({
  
        success: true,
  
        message: "Login successful",
  
      });
  
    }
  
    return res.status(401).json({
  
      success: false,
  
      message: "Invalid username or password",
  
    });
  
  });

  app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});