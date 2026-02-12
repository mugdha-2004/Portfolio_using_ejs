const express = require('express');
const app = express();


app.set('view engine', 'ejs');


app.use(express.static('public'));

//dyanamic portfolio data
const portfolioData = {
    name: "Mugdha Shinde",
    role: "Web Developer",
    about: "I am a passionate web developer learning modern technologies and building responsive websites.",

    skills: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "EJS"],

    projects: [
        {
            title: "Portfolio Website",
            desc: "Personal portfolio built using Node.js and EJS."
        },
        {
            title: "Todo App",
            desc: "Simple task manager using JavaScript."
        }
    ],

    contact: {
        email: "mugdha@gmail.com",
        location: "Pune, Maharashtra"
    }
};
//  Home 
app.get('/', (req, res) => {
    res.render('home', { data: portfolioData });
});

//  About
app.get('/about', (req, res) => {
    res.render('about', { data: portfolioData });
});

//  Projects
app.get('/projects', (req, res) => {
    res.render('projects', { data: portfolioData });
});

//  Skills 
app.get('/skills', (req, res) => {
    res.render('skills', { data: portfolioData });
});

//  Contact 
app.get('/contact', (req, res) => {
    res.render('contact', { data: portfolioData });
});

//fallback
app.use((req, res) => {
    res.status(404).send("404 Page Not Found");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


