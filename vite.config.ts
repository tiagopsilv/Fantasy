import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@radix-ui/react-slot@1.1.2": "@radix-ui/react-slot",
      "@radix-ui/react-avatar@1.1.3": "@radix-ui/react-avatar",
      "class-variance-authority@0.7.1": "class-variance-authority",
      // adicione outros @radix-ui/...@x.y.z aqui se aparecerem
    },
  },
});
