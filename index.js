const express = require('express');
const app = express();
const PORT = process.env.PORT || 80;

app.get('/', (req, res) => {
  res.send("Hello from Sujith's CI/CD Pipeline using Jenkins, Docker & EC2!");
});

app.listen(PORT, () => console.log(`Running on port ${PORT}`));
