const express = require('express');
const tasksRoutes = require('./routes/tasks');
const logger = require("./middleware/logger");

const app = express();
const port = 3000;




app.use(express.json());
app.use('/api/tasks', tasksRoutes);

app.use(logger);
app.use(express.json());
app.use("/api/tasks", tasksRoutes);

app.get('/', (req, res) => {
    res.json({
        message: "Welcome to the StudyFlow API",
        version: "1.0.0"
    });
 ``
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});