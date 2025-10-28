import amqplib, { Channel, Connection, ConsumeMessage } from "amqplib";

const AMQP_URL = process.env.CLOUDAMQP_URL || "amqp://guest:guest@localhost:5672/";
const EXCHANGE = "app.events";
const QUEUE = "log-service.queue";
const ROUTING_KEY = "product.created";

async function start() {
    const conn: Connection = await amqplib.connect(AMQP_URL);
    const ch: Channel = await conn.createChannel();

    await ch.assertExchange(EXCHANGE, "topic", { durable: true });
    await ch.assertQueue(QUEUE, { durable: true });
    await ch.bindQueue(QUEUE, EXCHANGE, ROUTING_KEY);

    console.log(" [*] Waiting for messages in %s. To exit press CTRL+C", QUEUE);
    ch.consume(QUEUE, (msg: ConsumeMessage | null) => {
        if (msg) {
            try {
                const content = JSON.parse(msg.content.toString());
                console.log(" [x] Received event:", content.event, "data:", content.data);
                ch.ack(msg);
            } catch (err) {
                console.error("Failed processing message", err);
                ch.nack(msg, false, false);
            }
        }
    }, { noAck: false });
}

start().catch(err => {
    console.error("Consumer error", err);
    process.exit(1);
});
