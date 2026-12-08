require("dotenv").config();

const app = require("./app");
const connectDB = require("./src/config/db");
const mongoose = require("mongooose");

const PORT = process.env.PORT || 5000;
let server;

async function startServer() {
  try {
    await connectDB();
    server = app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`),
    );
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

async function shutdown(signal){
  console.log(`${signal} received. Shutting down...`);
  if(server){
    server.close(async ()=>{
      try {
        await mongoose.connection.close();
        console.log("Server and MongoDB connection closed.");
        process.exit(0);
      } catch (error) {
        console.error("Shutdown error: ",error.message);
        process.exit(1);
      }
    })
  }else{
    process.exit(0);
  }
}

process.on('SIGINT',()=>shutdown('SIGINT'));
process.on('SIGTERM',()=>shutdown('SIGTERM'));

startServer();
