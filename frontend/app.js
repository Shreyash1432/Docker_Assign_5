const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));


app.get('/', (req, res) => {
    res.render('index');
});


app.post('/submit', async (req, res) => {
    const { name, email, phone } = req.body;

    try {
        const response = await axios.post('http://backend:5000/submit', {
            name,
            email,
            phone
        });

        res.send(response.data);

    } catch (error) {
        console.error("ERROR:", error.message);

        if (error.response) {
            res.send("Backend error: " + JSON.stringify(error.response.data));
        } else if (error.request) {
            res.send("Cannot connect to backend. Check Docker or URL.");
        } else {
            res.send("Error: " + error.message);
        }
    }
});


app.get('/data', async (req, res) => {
    try {
        const response = await axios.get('http://backend:5000/data');
        res.json(response.data);
    } catch (error) {
        console.error(error.message);
        res.send("Error fetching data");
    }
});

app.listen(3000, () => {
    console.log("Frontend running on port 3000");
});