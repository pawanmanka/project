import kafka from "./client.js";
import UserProfile from "../models/UserProfile.js";

const consumer = kafka.consumer({
    groupId: "user-service-group"
});

export const startConsumer = async () => {

    await consumer.connect();

    console.log("✅ Consumer Connected");

    await consumer.subscribe({
        topic: "user-events",
        fromBeginning: false
    });

    await consumer.run({

        eachMessage: async ({ topic, partition, message }) => {

            try {

                const event = JSON.parse(message.value.toString());

                console.log("Received Event:", event);

                switch (event.event) {

                    case "USER_REGISTERED":

                        await UserProfile.create({
                            user_id: event.userId,
                            name: event.name,
                        });

                        console.log("✅ Profile Created");

                        break;

                    default:
                        console.log("Unknown Event");
                }

            } catch (error) {
                console.error(error);
            }

        }

    });

};