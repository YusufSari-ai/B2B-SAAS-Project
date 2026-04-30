import path from "path";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { defineConfig } = require("prisma/config");

export default defineConfig({
  schema: path.join(process.cwd(), "prisma/schema.prisma"),
});
