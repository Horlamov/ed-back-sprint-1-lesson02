import {MongoClient, Collection} from "mongodb";

const mongoURI = process.env.MONGO_URI || "mongodb+srv://admin:qwerty123@cluster0.f8lvbsj.mongodb.net/" ||"mongodb://localhost:27017" || "mongodb://0.0.0.0:27017";
const dbName = "test";

const client = new MongoClient(mongoURI);

export let blogsCollection: Collection;
export let postsCollection: Collection;

export async function runDb() {
    try{
        await client.connect();
        console.log("Connect to MongoDB");

        const db = client.db(dbName);
        blogsCollection = db.collection('blogs');
        postsCollection = db.collection('posts');
    } catch (e) {
        console.error('Error connect', e);
        await client.close();
    }
}
