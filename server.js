// Configure Express
const express = require('express');
const port = 3000;
const app = express();

// Middleware
app.use(express.json()); // Parses incoming JSON requests

// Setting up Routes when the URL /contacts is called
const contactsRouter = require('./routes/apiRoute.js');
// BTW this is the link to the api => "/shortenURL" || connecting to routes
app.use('/api', contactsRouter);

// Start server on port
app.listen(port, () => {
    app.emit('open');
    console.log(`Server is running on port ${port}`);
})