import { Kafka } from "kafkajs";

const kafka = new Kafka({
    clientId: process.env.KAFKA_CLIENT_ID || "auth-service",
    brokers: [process.env.KAFKA_BROKER || "kafka:9092"]
});

export default kafka;