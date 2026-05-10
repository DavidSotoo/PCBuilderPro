# 🖥️ PC Builder Pro

¡Hola! Soy David. Este proyecto nació de algo que me ha apasionado durante años: el hardware. Todos sabemos que armar una PC desde cero puede ser una experiencia increíble, pero también un dolor de cabeza gigante si no tienes cuidado. Comprar una placa base que no entra en el gabinete, o peor aún, una fuente de poder que no aguanta el consumo de tu tarjeta gráfica y termina apagando el sistema (o dañando componentes), son errores súper comunes y costosos.

Por eso construí **PC Builder Pro**. No es solo un carrito de compras; es un configurador inteligente que se asegura de que lo que estás armando tiene sentido y es completamente compatible.

## 🧠 Lógica de Ingeniería

Quería que la app se comportara como ese amigo experto en hardware que te asesora mientras compras:

*   **Compatibilidad Inteligente (Socket y Form Factor):** En cuanto eliges un procesador (ej. un Intel Core i5 con socket LGA1700), el backend automáticamente filtra y solo te permite ver placas base que tengan ese mismo socket. Además, si escoges una placa base ATX, el sistema se asegura de que el gabinete que te sugiera soporte el tamaño ATX. ¡Cero sorpresas al momento de ensamblar!
*   **Cálculo Energético en Tiempo Real:** El miedo número uno al armar una PC es calcular mal la fuente. Para solucionar esto, implementé un sumador dinámico que lee el TDP (Wattage) de cada componente que seleccionas.
*   **El Margen de Seguridad del 20%:** Nunca es buena idea correr una fuente de poder al 100% de su capacidad. Por eso, programé una regla de negocio donde el sistema suma el consumo total y automáticamente le **añade un margen de seguridad del 20%** (*Overhead*). Cuando llegas a la sección de "Power Supply", la API solo te muestra fuentes que superan ese límite recomendado.

## 🛠️ Retos Técnicos y Evolución

El desarrollo de esta app con el stack MERN y Tailwind CSS v4 trajo retos súper interesantes.

El mayor desafío lo tuvimos al implementar la **Exportación de Presupuestos a PDF**. Originalmente, quería que el usuario pudiera descargar una "fotografía" de su Build usando `html2canvas`. Sin embargo, Tailwind v4 trajo una revolución usando funciones modernas de color como `oklch` de forma nativa para el Dark Mode. `html2canvas` simplemente no soporta estas funciones experimentales y terminaba crasheando y rompiendo la app.

**La Solución:** En lugar de forzar una herramienta obsoleta, pivotamos y migramos a **`jsPDF` con `jspdf-autotable`**. Esto nos obligó a reescribir toda la lógica de exportación, pero el resultado fue infinitamente superior: pasamos de tener un "screenshot" pesado y no escalable, a generar un **PDF Vectorial Real**. Ahora el presupuesto se dibuja de forma nativa desde el cliente, el texto es seleccionable, el diseño es limpio (independiente del Dark Mode de la web) y, lo mejor de todo, no interfiere con los nuevos estándares de CSS.

## ⚙️ Stack Tecnológico

*   **Frontend:** React, Tailwind CSS (v4), Vite.
*   **Backend:** Node.js, Express.
*   **Base de Datos:** MongoDB Atlas + Mongoose.
*   **Extras:** `jsPDF` (Exportación vectorial).

---
*Hecho con paciencia, mucho café y amor por el hardware.*
