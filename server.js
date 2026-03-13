//port config
const port = 3001;
//express config
const exp = require('express');
//config the server applicaton
const app = exp();
let userName = "";

app.use(exp.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <form action="/submit-name" method="POST">
            <input type="text" name="first_name" placeholder="Enter your name">
            <button type="submit">Get Greeting</button>
        </form>
    `);
});


app.post('/submit-name', (req, res) => {
    userName = req.body.first_name; 
    res.redirect('/greet'); 
});


app.get('/greet', (req, res) => {
    res.send(`<h1>Hello, ${userName}!</h1><a href="/">Go Back</a>`);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});