const express = require('express');
const exphbs = require('express-handlebars');
const bodyPaser = require('body-parser');
const {Sequelize,  QueryTypes,  EmptyResultError }=require('sequelize');
const bcrypt = require('bcrypt');
const mysql = require('mysql2');
const multer = require('multer');
const session = require('express-session');
const fs = require('fs');
const { error } = require('console');
const { create } = require('domain');

const app = express();

app.engine('handlebars', exphbs.engine({defaultlayouts:'main'}));
app.set('view engine','handlebars');
app.use(bodyPaser.urlencoded({ extended : false}))
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));


const sequelize = new Sequelize('node_crashcourse', 'root', '', {
    dialect: 'mysql'
});

sequelize.authenticate().then(() => {
    console.log('database connected successsfully');
}).catch((error) =>console.log(error, 'an error occured'));



const PORT = 3000;

app.listen(3000, () =>{
    console.log(`server running at PORTS ${PORT}`);
})


const tbl_users = sequelize.define('tbl_users',
    {
        firstname:Sequelize.STRING,
        othername:Sequelize.STRING,
        email:Sequelize.STRING,
        phone:Sequelize.STRING,
        address:Sequelize.STRING,
        gender: Sequelize.STRING,
        username: Sequelize.STRING,
        password: Sequelize.STRING,
}, {tablename: "tbl_users"}

);

tbl_users.sync();


app.get('/', (req, res) =>{
    res.render('index', {
        layout: 'landing'
    });
});

app.get('/signup', (req, res) =>{
    res.render('signup',{
        layout:''
    });
});

app.get('/login', (req, res) =>{
    res.render('login',{
        layout:''
    });
});
app.post('/signup_process', async(req, res) =>{
    try{
        const  user ={
            firstname,
            othername,
            email,
            phone,
            address,
            gender,
            username,
            password
        } = req.body;
        if(
            firstname == "" ||
            othername == "" ||
            email == "" ||
            phone == "" ||
            address == "" ||
            gender == "" ||
            username == "" ||
            password == "" 

        ) {
            res.render("signup_process", {error:
                "please fill all entries"
            });
        }else {
            const createuser = tbl_users.build({
            firstname: firstname,
            othername: othername,
            email:email,
            phone:phone,
            address:address,
            gender:gender,
            username:username,
            password:password
            });

            createuser.save();
            res.render("login", {user_creat: "successfully"});
        }
    } catch(err){
        console.log(err);
    }
});
