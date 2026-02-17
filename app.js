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

app.get('/dashboard', (reg, res) =>{
    res.render('dashboard',{
        layout:''
    })
})

app.get('/login', (req, res) =>{
    res.render('login',{
        layout:''
    });
});


app.post('/login_process', async(req, res) =>{

       try{
        const{
            username,
            password
        } = req.body;

        const userexist = await tbl_users.findOne({
                where: { username: username }
            });

if (userexist &&(await bcrypt.compare(password,userexist.password))) {
    return res.render("dashboard");
}else{
    console.log('cant login in')
}

}catch(err){
    console.log(err);
}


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
const hashpass = await bcrypt.hash(req.body.password, 10);

        const userexist = await tbl_users.findOne({
                where: { email: email }
            });

if (userexist) {
    return res.render("signup", {
        error: "This user already exists"
    });
}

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
            res.render("signup", {error:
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
            password:hashpass
            });

            createuser.save();
            res.render("login", {user_creat: "successfully"});
        }
    } catch(err){
        console.log(err);
    }
});
