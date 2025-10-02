const express = require("express"); // Import the Express library for building web applications
const axios = require("axios"); // Import Axios for making HTTP requests
require("dotenv").config(); // Load environment variables from a .env file
const fs = require("fs"); // Import the file system module for logging callback data

const app = express(); // Create an Express application
app.use(express.json()); // Middleware to parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies

// 1. Function to generate access token
async function generateToken() {
  const auth = Buffer.from(
    process.env.CONSUMER_KEY + ":" + process.env.CONSUMER_SECRET
  ).toString("base64");

  try {
    const response = await axios.post(
      `${process.env.KCB_BASE_URL}/token?grant_type=client_credentials`,
      {},
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Basic ${auth}`,
        },
      }
    );
    return response.data.access_token;
  } catch (error) {
    console.error("Error generating token:", error);
    throw error;
  }
}

// Test token generation
app.get("/token", async (req, res) => {
  console.log("/token endpoint hit");
  try {
    const token = await generateToken();
    // console.log("Generated Token:", token);
    res.json({ token });
  } catch (error) {
    res
      .status(500)
      .json({
        error:
          "Failed to generate token: " + (error.message || error.toString()),
      });
  }
});

// 2. Function to initiate/trigger STK Push
app.get("/stkpush", async (req, res) => {
  const token = await generateToken();
  // console.log("Generated Token:", token);

  try {
    const response = await axios.post(
      `${process.env.KCB_BASE_URL}/mm/api/request/1.0.0/stkpush`,
      {
        phoneNumber: process.env.PHONE_NUMBER,
        amount: process.env.AMOUNT,
        invoiceNumber: process.env.INVOICE_NUMBER,
        sharedShortCode: true,
        orgShortCode: process.env.ORG_SHORT_CODE,
        orgPassKey: "",
        callbackUrl: process.env.CALLBACK_URL,
        transactionDescription: "Payment for school fees",
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    res.json(response.data);
  } catch (error) {
    console.error("Error initiating STK Push:", error);
    res
      .status(500)
      .json({ error: "Failed to initiate STK Push: " + error.message });
  }
});

// 3. Callback endpoint to handle responses from KCB
app.post("/callback", (req, res) => {
  console.log("/callback endpoint hit");
  console.log("Callback received body:", req.body);

  // (Optional) log the callback data to a file or database for record-keeping
  // For example, you could use fs to append the data to a file

  fs.appendFile("callback.log", JSON.stringify(req.body) + "\n", (err) => {
    if (err) {
      console.error("Error logging callback data:", err);
    }
  });
  res.status(200).send("Callback received");
});

const PORT = process.env.PORT || 3000; // Define the port the app will run on

// Start the server and listen on the defined port
app.listen(PORT, () => {
  console.log("Server is running on http://localhost:" + PORT);
});
