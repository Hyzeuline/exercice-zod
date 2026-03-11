import dotenv from "dotenv";
dotenv.config();

import app from "./server";

const PORT = process.env.PORT || 3000;

//connexion au port
app.listen(PORT, () => {
  console.log(`Connect to port ${PORT}`);
});
