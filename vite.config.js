import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/k22-day22-react-ecommerce-hooks/",
  plugins: [react(), tailwindcss()],
});
