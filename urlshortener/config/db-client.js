import mysql from 'mysql2/promise'
import {env} from "./env.js"
console.log(env.DATABASE_NAME)
export const db =  await mysql.createConnection({
    host: env.DATABASE_HOST,
    user: env.DATABASE_USER,
    password: env.DATABASE_PASSWORD,
    database: env.DATABASE_NAME
})  
