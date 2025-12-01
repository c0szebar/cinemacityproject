import express from 'express';
import * as db from "./db.js";

import { fileURLToPath } from 'url';
import { dirname } from 'path';

const PORT = 3000;
const app = express();

app.use(express.json());
app.use(express.static("public"));

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.get('/', (req, res) => {
    res.redirect('/login');
  });

app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/public/loginregister.html');
  });

app.get("/hello", (req, res) => {
    res.status(200).send("Hello, World!");
});

app.get("/api/users", (req, res) => {
    const allUsers = db.getUsers();
    res.status(200);
    res.json(allUsers);
});

app.post("/api/register", (req, res) => {
    const { username, email, password_hash, role } = req.body;

    const newUser = db.insertUser(username, email, password_hash, role);
    res.status(201);
    res.json(newUser);
});

app.get("/api/movies", (req, res) => {
    const allMovies = db.getMovies();
    res.status(200);
    res.json(allMovies);
});

app.get("/api/movies/:id", (req, res) => {
    const movie = db.getMovieById(req.params.id);
    res.status(200);
    res.json(movie);
});

app.delete("/api/movies/:id", (req, res) => {
    const movie = db.getMovieById(req.params.id);
    res.status(200);
    res.json(movie);
});

app.get("/api/comments", (req, res) => {
    const allComments = db.getComments();
    res.status(200);
    res.json(allComments);
});

app.post("/api/movies/comment", (req, res) => {
    const { user_id, movie_id, comment, created_at } = req.body;

    const newComment = db.insertComment(user_id, movie_id, comment, created_at);
    res.status(201);
    res.json(newComment);
});

app.post("/api/movies", (req, res) => {
    const { title, director, release_year, description, genre, rating, poster_url, created_at } = req.body;

    const newMovie = db.insertMovie(title, director, release_year, description, genre, rating, poster_url, created_at);
    res.status(201);
    res.json(newMovie);
});

app.get("/api/ratings", (req, res) => {
    const allRatings = db.getRatings();
    res.status(200);
    res.json(allRatings);
});

app.post("/api/movies/rate", (req, res) => {
    const { user_id, movie_id, rating, created_at } = req.body;

    const newMovieRating = db.insertRating(user_id, movie_id, rating, created_at);
    res.status(200);
    res.json(newMovieRating);
});

// Ez KELL ahhoz, hogy tényleg "hallgassa" a szerver a megadott portot, e nélkül nem fogod elérni, hiába indítod el npm run dev vagy npm run start paranccsal.
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});