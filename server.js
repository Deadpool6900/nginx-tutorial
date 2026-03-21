import express from "express";
import { dirname ,join} from 'path';
const app = express();
const port = 3000;

// FOR NODE VERSION < 14
// import { fileURLToPath } from 'url';
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// FOR NODE VERSION >= 14
const __dirname = import.meta.dirname;
app.use(express.static(__dirname));

const replica = process.env.APP_NAME || "replica not found";

app.use('/',(req,res)=>{
    res.sendFile(join(__dirname,'index.html'));
    console.log(`Request served by ${replica}`);
})

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})