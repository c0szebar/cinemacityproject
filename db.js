import Database from 'better-sqlite3';

const adatbazis = new Database('./database/adatbazis.db');

adatbazis.prepare(`CREATE TABLE IF NOT EXISTS users(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    email TEXT,
    password_hash TEXT,
    role TEXT)`).run();

adatbazis.prepare(`CREATE TABLE IF NOT EXISTS movies(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        director TEXT,
        release_year INTEGER,
        description TEXT,
        genre TEXT,
        rating INTEGER,
        poster_url TEXT,
        created_at DATE)`).run();

adatbazis.prepare(`CREATE TABLE IF NOT EXISTS ratings(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            movie_id INTEGER,
            rating INTEGER,
            created_at DATE,
            FOREIGN KEY(user_id) REFERENCES users(id),
            FOREIGN KEY(movie_id) REFERENCES movies(id))`).run();

adatbazis.prepare(`CREATE TABLE IF NOT EXISTS comments(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id INTEGER,
                movie_id INTEGER,
                comment TEXT,
                created_at DATE,
                FOREIGN KEY(user_id) REFERENCES users(id),
                FOREIGN KEY(movie_id) REFERENCES movies(id))`).run();

export const getUsers = () => adatbazis.prepare("SELECT *  FROM users").all();

export const getMovies = () => adatbazis.prepare("SELECT *  FROM movies").all();

export const getMovieById = (id) => adatbazis.prepare("SELECT *  FROM movies WHERE id = ?").get(id);

export const getRatings = () => adatbazis.prepare("SELECT *  FROM ratings").all();

export const getComments = () => adatbazis.prepare("SELECT *  FROM comments").all();

export const getMovieComments = (id) => adatbazis.prepare("SELECT *  FROM comments WHERE movie_id = ?").get(id);

export const insertUser = (username, email, password_hash, role) => {
    adatbazis.prepare("INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)").run(username, email, password_hash, role);
}

export const deleteUser = (id) => {
    adatbazis.prepare("DELETE FROM users WHERE id = ?").run(id);
}

export const insertMovie = (title, director, release_year, description, genre, rating, poster_url, created_at) => {
    adatbazis.prepare("INSERT INTO movies (title, director, release_year, description, genre, rating, poster_url, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)").run(title, director, release_year, description, genre, rating, poster_url, created_at);
}

export const deleteMovie = (id) => {
    adatbazis.prepare("DELETE FROM movies WHERE id = ?").run(id);
}

export const insertRating = (user_id, movie_id, rating, created_at) => {
    adatbazis.prepare("INSERT INTO ratings (user_id, movie_id, rating, created_at) VALUES (?, ?, ?, ?)").run(user_id, movie_id, rating, created_at);
}

export const deleteRating = (id) => {
    adatbazis.prepare("DELETE FROM ratings WHERE id = ?").run(id);
}

export const insertComment = (user_id, movie_id, comment, created_at) => {
    adatbazis.prepare("INSERT INTO comments (user_id, movie_id, comment, created_at) VALUES (?, ?, ?, ?)").run(user_id, movie_id, comment, created_at);
}

export const deleteComment = (id) => {
    adatbazis.prepare("DELETE FROM comments WHERE id = ?").run(id);
}