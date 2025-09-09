import React from "react";
import { generateMeta } from "@/lib/utils";
import { promises as fs } from "fs";
import path from "path";

import Tasks from "@/app/dashboard/(auth)/apps/todo-list-app/tasks";

async function getTasks() {
  const data = await fs.readFile(
    path.join(process.cwd(), "app/dashboard/(auth)/apps/todo-list-app/data/tasks.json")
  );
  return JSON.parse(data.toString());
}

export async function generateMetadata() {
  return generateMeta({
    title: "Punch List",
    description:
      "Manage construction punch list items grouped by project. Track completion status and assign corrections to team members.",
    canonical: "/apps/todo-list-app"
  });
}

export default async function Page() {
  const tasks = await getTasks();

  return <Tasks tasks={tasks} />;
}
