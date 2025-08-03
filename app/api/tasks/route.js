import { NextResponse } from 'next/server';
import { getTasks, addTask, updateTask, deleteTask } from '../../../db/tasks';

export async function GET() {
  const tasks = await getTasks();
  return NextResponse.json(tasks);
}

export async function POST(req) {
  const data = await req.json();
  await addTask(data);
  return NextResponse.json({ ok: true });
}

export async function PUT(req) {
  const { id, update } = await req.json();
  await updateTask(id, update);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req) {
  const { id } = await req.json();
  await deleteTask(id);
  return NextResponse.json({ ok: true });
}
