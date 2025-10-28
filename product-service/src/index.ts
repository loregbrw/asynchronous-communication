import express from "express";
import { v4 as uuidv4 } from "uuid";
import { publishMessage } from "./rabbitmq";

const app = express();
app.use(express.json());

const AMQP_URL = process.env.CLOUDAMQP_URL || "amqp://guest:guest@localhost:5672/";
const EXCHANGE = "app.events";

app.post("/products", async (req, res) => {
    try {
        const { name } = req.body;
        const id = uuidv4();

        const product = { id, name, createdAt: new Date().toISOString() };

        await publishMessage(AMQP_URL, EXCHANGE, "product.created", {
            event: "product.created",
            data: product
        });

        return res.status(201).json({ message: "Product created", product });
    } catch (err) {
        console.error("Error creating product:", err);
        return res.status(500).json({ error: "Internal error" });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Product service listening on ${PORT}`));
