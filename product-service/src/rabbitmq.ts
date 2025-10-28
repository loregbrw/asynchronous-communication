import amqplib, { Channel, Connection } from "amqplib";

let conn: Connection | null = null;
let channel: Channel | null = null;

export async function getChannel(amqpUrl: string): Promise<Channel> {
    if (channel) return channel;
    if (!conn) conn = await amqplib.connect(amqpUrl);
    channel = await conn.createChannel();
    return channel;
}

export async function publishMessage(amqpUrl: string, exchange: string, routingKey: string, message: object) {
    const ch = await getChannel(amqpUrl);
    await ch.assertExchange(exchange, "topic", { durable: true });
    const payload = Buffer.from(JSON.stringify(message));
    ch.publish(exchange, routingKey, payload, { persistent: true });
}