const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/contact", (req, res) => {
    console.log(req.body);
    res.send({status:"Message reçu"});
});

app.listen(3000, () => {
    console.log("Serveur lancé sur http://localhost:3000");
});
