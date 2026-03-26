const express = require('express');
const mongoose = require('mongoose');
const BlogPost = require('./models/BlogPost');

const app = express();

// đọc dữ liệu từ form
app.use(express.urlencoded({ extended: true }));

// dùng ejs
app.set('view engine', 'ejs');

// kết nối MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/blogDB')
  .then(() => console.log('Kết nối MongoDB thành công'))
  .catch(err => console.log(err));

// route trang chủ
app.get('/', async (req, res) => {
  const posts = await BlogPost.find({});

  res.render('index', { posts });
});

// route mở form
app.get('/blogposts/new', (req, res) => {
  res.render('create');
});

// route lưu dữ liệu
app.post('/blogposts/store', async (req, res) => {
  console.log(req.body);

  await BlogPost.create({
    title: req.body.title,
    body: req.body.body
  });

  res.redirect('/');
});

// chạy server
app.listen(3000, () => {
  console.log('Server chạy tại http://localhost:3000');
});
app.get('/blogposts/:id', async (req, res) => {
  const post = await BlogPost.findById(req.params.id);
  res.render('detail', { post });
});
app.post('/blogposts/delete/:id', async (req, res) => {
  await BlogPost.findByIdAndDelete(req.params.id);
  res.redirect('/');
});
app.get('/blogposts/edit/:id', async (req, res) => {
  const post = await BlogPost.findById(req.params.id);
  res.render('edit', { post });
});
app.post('/blogposts/update/:id', async (req, res) => {
  await BlogPost.findByIdAndUpdate(req.params.id, {
    title: req.body.title,
    body: req.body.body
  });

  res.redirect('/');
});