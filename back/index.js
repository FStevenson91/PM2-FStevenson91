const app = require("./src/server.js");
const router = require("./src/routes/index.js");
const conDb = require("./src/config/conDb.js");

conDb()
.then(()=> {  
    app.listen(3000, () =>{
        console.info("DB connection succesfull");
    });
    
    app.use(router);
    
    app.get("/", (_req, res)=>{
        res.send("Server is running");
    });
});