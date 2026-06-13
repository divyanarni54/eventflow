const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://event_user:password@cluster2.indboir.mongodb.net/eventflowdb"
  )
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log(err);
  });