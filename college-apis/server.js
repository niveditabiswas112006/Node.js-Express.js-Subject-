const  express=require('express');
const bcrypt=require('bcryptjs');
const passport=require('passport');
const LocalStrategy=require('passport-local').Strategy;

const app=express();
app.use(express.json());

const requestLogger=(request,response, next)=>{
    console.log(`${request.method} ${request.path} - ${new Date().toISOString}`);
    next();
}

app.use(requestLogger);

const colleges=[
    {id:1, name:'Harvard University', location:'Cambridge, MA'},
    {id:2, name:'Stanford University', location:'Stanford, CA'},
    {id:3, name:'MIT', location:'Cambridge, MA'},
    {id:4, name:'University of California, Berkeley', location:'Berkeley, CA'},
    {id:5, name:'Princeton University', location:'Princeton, NJ'}   
];

const users=[];

passport.use(new LocalStrategy((username,password,done)=>{

    const user=users.find((user)=>user.username===username);

    if(user){
        return done(null,false,{message:'Incorrect username'});
    }

    const isMatch=bcrypt.compare(password,user.password);

    if(!isMatch){
        return done(null, false,{message:'Incorrect password.'});
    }

    return done(null, user);
}))

app.use(passport.initialize());

const isAuthenticated=passport.authenticate('local',{session:false});

app.post('/register',async(request,response)=>{
    try{
        const {username,email,password}=request.body;

        const existingUsername=users.find((user)=>user.username===username);

        if(existingUsername){
            response.status(400).json({message:'Username already exists'});
        }

        const existingEmail=users.find((user)=>user.email===email);

        if(existingEmail){
            response.status(400).json({message:'Email already exists'});
        }

        const hashPassword=await bcrypt.hash(password,10);

        const newUser={
            id:users.length+1,
            username:username,
            email:email,
            password:hashPassword
        }

        users.push(newUser);

        response.status(201).json({message:'User register Successfully', newUser});

    } catch (error) {
        response.status(500).json({message:'Internal Server Error'});
    }
});

app.get('/',isAuthenticated,(request,response)=>{
    response.send('Welcome college apis');
});

app.get('/colleges',(request,response)=>{
    response.send(colleges);
});

app.get('/colleges/:id',isAuthenticated,(request,response)=>{
    try{
        const college=colleges.find((college)=>college.id===parseInt(request.params.id));
        if(!college){
            response.status(404).json({message:'College Not Found'});
        }
        else{
            response.send(college);
        }
    } catch (error) {
        response.status(505).json({message:'Internal Server Error'});
    }
});

app.post('/colleges',isAuthenticated,(request,response)=>{
    try{
        const{id,name,location}=request.body;
        const newcollege={
            id:colleges.length+1,
            name:name,
            location:location
        };
        colleges.push(newcollege);
        response.status(201).send({message:'College Added Successfully', newcollege});
    } catch (error){
        response.status(500).json({message:'Internal Server Error'});
    }
});

app.put('/colleges/:id',isAuthenticated,(request,response)=>{
    try{
        const college=colleges.find((college)=>college.id===parseInt(request.params.id));
        if(!college){
            response.status(404).json({message:'College Not Found'});
        }
        else{
            college.name=request.body.name;
            college.location=request.body.location;
            response.status(200).json({message:'College Added Successfully',college});
        }
    } catch (error) {
        response.status(500).json({message:'Internal Server Error'});
    }
});

app.delete('/colleges/:id',isAuthenticated,(request,response)=>{
    try{
        const collegeIndex=colleges.findIndex((college)=>college.id===parseInt(request.params.id));
        if(collegeIndex===-1){
            response.status(404).json({message:'College Not Found'});
        }
        else{
            colleges.splice(collegeIndex,1);
            response.status(200).json({message:'College Deleted Successfully'});
        }
    } catch (error) {
        response.status(500).json({message:'Internal Server Error'});
    }
});

app.listen(4000,()=>{
    console.log('Server is running on port 4000');
});

