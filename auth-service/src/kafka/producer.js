
import kafka from "./client.js";

const producer = kafka.producer();

export const connectProducer = async () => {
    try {
        await producer.connect();
        console.log("✅ Kafka Producer Connected");
    } catch (error) {
        console.error("Producer Connection Error:", error);
    }
};

export const disconnectProducer = async () => {
    await producer.disconnect();
};

export const publishEvent = async (topic, payload) => {
    try {
        await producer.send({
            topic,
            messages: [
                {
                    key: String(payload.userId),
                    value: JSON.stringify(payload)
                }
            ]
        });

        console.log("✅ Event Published:", payload.event);

    } catch (error) {
        console.error("Publish Error:", error);
    }
};