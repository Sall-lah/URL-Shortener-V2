// Configure dotenv
require('dotenv').config(); // to read .env file

// Configure postgreSQL connection
// Untuk menghubungkan antara nodejs dan postgreSQL disarankan pakai "Pool" kalo mau bikin rest API
// Tapi kalo semisal gak perlu Rest API bisa pake Client
const pg = require('pg');
const pool = new pg.Pool({ // <- Pake "Pool" kalo mau di pake di rest api karena gk perlu connect dan end kayak "Client"
    host: "localhost", // the host name
    user: "postgres", // The user role Ex: Student or Admin on Login/Group Roles
    port: 5432, // the port
    password: process.env.DB_PASSWORD, // the user password on the DB
    database: "shortener", // The db name
    max: 5,                      // max connection to db
    idleTimeoutMillis: 30000,     // timeout in ms for idle connections connected to db
    connectionTimeoutMillis: 2000, // timeout for acquiring a connection to db
})

module.exports = pool; // export pool to use on other file
