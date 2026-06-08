const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 8000;

let students = [];

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.redirect('/dashboard');
});

app.get('/dashboard', (req, res) => {
  res.render('dashboard');
});

app.get('/student/create', (req, res) => {
  res.render('createStudent');
});

app.post('/student/create', (req, res) => {
  const student = {
    id: Date.now(),
    name: req.body.name,
    email: req.body.email,
    course: req.body.course,
    phone: req.body.phone,
  };

  students.push(student);
  res.redirect('/student/list');
});

app.get('/student/list', (req, res) => {
  res.render('studentsList', { students });
});

app.get('/student/view/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(item => item.id === id);

  if (!student) {
    return res.redirect('/student/list');
  }

  res.render('studentDetails', { student });
});

app.get('/student/edit/:id', (req, res) => {
  const id = Number(req.params.id);
  const student = students.find(item => item.id === id);

  if (!student) {
    return res.redirect('/student/list');
  }

  res.render('editStudent', { student });
});

app.post('/student/update/:id', (req, res) => {
  const id = Number(req.params.id);
  students = students.map(student => {
    if (student.id === id) {
      return {
        ...student,
        name: req.body.name,
        email: req.body.email,
        course: req.body.course,
        phone: req.body.phone,
      };
    }
    return student;
  });

  res.redirect('/student/list');
});

app.post('/student/remove/:id', (req, res) => {
  const id = Number(req.params.id);
  students = students.filter(student => student.id !== id);
  res.redirect('/student/list');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
