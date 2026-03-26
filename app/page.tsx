"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Task = {
  id: number;
  title: string;
  created_at?: string;
};

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  // Salvar nova tarefa
  async function addTask() {
    if (task.trim() === "") return;

    await supabase.from("tasks").insert({ title: task });

    setTask("");
    loadTasks();
  }

  // Buscar todas as tarefas
  async function loadTasks() {
    const { data } = await supabase.from("tasks").select("*");

    setTasks(data ?? []);
  }

  // Carregar ao abrir a página
  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Lista de Tarefas</h1>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Digite uma tarefa"
      />

      <button onClick={addTask}>Adicionar</button>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>{t.title}</li>
        ))}
      </ul>
    </div>
  );
}