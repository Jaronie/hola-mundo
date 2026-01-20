//import express module
import express from 'express';

//define port number
const PORT = 3000;

//create an express application
const app = express();

//define root path
app.get('/', (req, res) => {

    //send response to client
    res.send('Hola, Mundo!');
});

// start server and listen on defined port
app.listen(PORT, () =>{
    console.log(`Server is running at 
        http://localhost:${PORT}`);
})