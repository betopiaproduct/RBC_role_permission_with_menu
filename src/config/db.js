import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/rbac_demo";
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, { autoIndex: true });
  console.log("✅ Mongo connected:", uri);
}
export async function disconnectDB() {
  await mongoose.disconnect();
  console.log("✅ Mongo disconnected");
}
export function getDBConnection() {
  return mongoose.connection;
}
export function isDBConnected() {
    return mongoose.connection.readyState === 1;
}

export function getMongooseInstance() {
    return mongoose;
}
