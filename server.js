import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Modelo
const auctionSchema = new mongoose.Schema({
  title: String,
  description: String,
  startingPrice: Number,
  createdAt: { type: Date, default: Date.now }
});
const Auction = mongoose.model("Auction", auctionSchema);

// Rutas
app.get("/auctions", async (req, res) => {
  const auctions = await Auction.find();
  res.json(auctions);
});

app.post("/auctions", async (req, res) => {
  const newAuction = new Auction(req.body);
  await newAuction.save();
  res.json(newAuction);
});

// Conexión MongoDB
mongoose.connect("TU_MONGO_URI_AQUÍ")
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.error(err));

app.listen(3000, () => console.log("API escuchando en puerto 3000"));

