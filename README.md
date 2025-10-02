# Integrating Lipa na MPESA (KCB MPESA STK Push) with Node.js

Mobile payments are the backbone of Kenya’s digital economy. KCB Bank provides APIs through their Buni API Gateway, allowing developers to trigger **Lipa na KCB (STK Push)** requests directly from their applications.  
In this guide, I’ll walk you through how to integrate KCB’s STK Push API with Node.js — from generating an access token to initiating an STK Push and handling callbacks from KCB using a tunnel (e.g. Tunnelmole).

---

## Prerequisites

- Node.js installed  
- A text editor (VS Code is recommended)  
- KCB API credentials (Consumer Key & Consumer Secret) from the KCB Buni API portal  
- A tunneling service (like Tunnelmole, ngrok, etc.) so KCB can reach your local callback endpoint  

---

## 1. Create a New Node.js Project

```bash
mkdir kcb-stk-push
cd kcb-stk-push
npm init -y
npm install axios express dotenv
