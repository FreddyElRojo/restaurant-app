// en este archivo iniciamos el servidor
import app from "./app/app";
import { config } from "dotenv";

config(); // Carga .env

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en puerto ${PORT}`);
});
