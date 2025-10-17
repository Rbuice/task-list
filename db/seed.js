import db from "#db/client";

import { createTask } from "#db/queries/tasks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  await createUser("Taskmaker", "task123");
  await createTask("Task 1", false, 1);
  await createTask("Task 2", false, 1);
  await createTask("Task 3", false, 1);
}
