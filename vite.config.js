import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base path matches the Assignment 03 GitHub Pages repository.
export default defineConfig({
  plugins: [react()],
  base: "/Berry-Web-Technologies-Assignment-03/"
});
