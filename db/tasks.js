import { connectDB } from './connect';

export async function getTasks() {
  const db = await connectDB();
  return db.collection('tasks').find({}).toArray();
}

export async function addTask(task) {
  const db = await connectDB();
  return db.collection('tasks').insertOne(task);
}

export async function updateTask(id, update) {
  const db = await connectDB();
  return db.collection('tasks').updateOne({ id }, { $set: update });
}

export async function deleteTask(id) {
  const db = await connectDB();
  return db.collection('tasks').deleteOne({ id });
}
