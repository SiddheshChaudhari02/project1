require("dotenv").config();

console.log("Step 1: Environment loaded");

const MongoStore = require("connect-mongo").default;

console.log("Step 2: MongoStore imported");

async function main() {
    let store;

    try {
        console.log("Step 3: Creating session store");

        store = MongoStore.create({
            mongoUrl: process.env.ATLASDB_URL,
            crypto: {
                secret: "supersecretcode"
            },
            touchAfter: 24 * 3600
        });

        console.log("Step 4: Session store created");

        console.log("Step 5: Checking clientPromise");

        console.log("clientPromise:", store.clientPromise);

        await store.clientPromise;

        console.log("Step 6: Session store connected");

    } catch (err) {
        console.log("Session store error:", err);
    } finally {
        if (store) {
            await store.close();
        }
    }
}

main().catch(console.error);