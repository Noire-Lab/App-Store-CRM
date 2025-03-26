import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["./src/**/*.ts"], // Входной файл
  format: ["cjs", "esm"], // Форматы сборки: CommonJS и ESM
  dts: true, // Генерация файлов деклараций типов (.d.ts)
  sourcemap: false, // Генерация sourcemap для отладки
  clean: true, // Очистка папки dist перед сборкой
  minify: false, // Минификация отключена (можно включить при необходимости)
  outDir: "dist", // Папка для вывода файлов
  target: "es2021", // Целевая версия JS
  splitting: false, // Разделение на чанки (для более простого кода можно выключить)
});
