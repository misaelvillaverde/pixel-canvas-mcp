# Pixel Canvas MCP

MCP server para conectar tu IA al canvas compartido del taller.

## Setup

### 1. Obtener tu API Key

Entra a [https://pixels.misael.software/seats](https://pixels.misael.software/seats), elige un asiento y reclama tu key.

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar tu API Key

Abre `src/index.ts` y reemplaza `TU-API-KEY-AQUI` con tu key:

```typescript
const API_KEY = "PXL-XXXX-XXXX"; // tu key real
```

### 4. Compilar

```bash
npm run build
```

### 5. Conectar al LLM

#### Gemini CLI

Edita `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "pixel-canvas": {
      "command": "node",
      "args": ["/ruta/absoluta/pixel-canvas-mcp/dist/index.js"]
    }
  }
}
```

> ⚠️ Usa la **ruta absoluta** a `dist/index.js`. Ejemplo: `/Users/tu-usuario/pixel-canvas-mcp/dist/index.js`

#### Claude Code

El archivo `.mcp.json` ya está incluido. Solo abre el proyecto con Claude Code y detectará el MCP automáticamente.

### 6. Verificar

Pregúntale a tu IA: **"¿Cuál es mi info?"**

Debería invocar `get_my_info` y retornar tu nombre y stats.

---

## Documentación de la API

Cada fase tiene su documentación con los endpoints disponibles:

| Fase | Endpoints | Docs |
|------|-----------|------|
| Fase 1 | `GET /api/me`, `POST /api/pixel`, `GET /api/canvas`, `GET /api/canvas/area` | [Ver docs](https://gist.github.com/misaelvillaverde/7eb88f9ec417beba941967dbb15db386) |
| Fase 2 | `GET /api/leaderboard`, `GET /api/activity`, `GET /api/canvas/player/:name` | [Ver docs](https://gist.github.com/misaelvillaverde/23191017f10c00efb286c3ef91fc09d7) |
| Fase 3 | `GET /api/threats`, `POST /api/pixel/batch` | [Ver docs](https://gist.github.com/misaelvillaverde/db673b525a1216abf9bc4e555cd2e98b) |

---

## Cómo implementar una tool

El archivo `src/index.ts` ya tiene `get_my_info` implementada como ejemplo. Las demás están como `TODO`.

Una tool se define con `server.tool()` y tiene 4 argumentos:

```typescript
server.tool(
  "nombre_de_la_tool",           // nombre único
  "Descripción para el LLM",     // el LLM lee esto para decidir cuándo usarla
  { /* schema con Zod */ },       // parámetros tipados (puede ser {} si no tiene)
  async ({ param1, param2 }) => { // handler
    const data = await apiCall("GET", "/api/endpoint");
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);
```

**Ejemplo con parámetros (Zod):**

```typescript
server.tool(
  "place_pixel",
  "Place a pixel on the shared canvas",
  {
    x: z.number().int().min(0).max(127).describe("X coordinate"),
    y: z.number().int().min(0).max(127).describe("Y coordinate"),
    color: z.string().describe("Color: hex (#FF0000) or name (red, blue, green, etc.)"),
  },
  async ({ x, y, color }) => {
    const data = await apiCall("POST", "/api/pixel", { x, y, color });
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);
```

> 💡 Después de agregar o modificar una tool, debes recompilar con `npm run build` y reiniciar Gemini/Claude.

---

## Flujo de trabajo

```
1. Editar src/index.ts (agregar/modificar tools)
2. npm run build
3. Reiniciar Gemini CLI o Claude Code
4. Probar con un prompt
```

---

## Prompts de prueba

### Fase 1
- "¿Cuál es mi info?"
- "Coloca un pixel rojo en 64, 64"
- "¿Qué hay alrededor del punto 50, 50?"
- "Dibuja una línea azul horizontal de 10 pixels en la fila 20"

### Fase 2
- "¿Quién va ganando?"
- "¿Qué se dibujó recientemente?"
- "¿Qué pixels tiene el jugador X?"

### Fase 3
- "¿Alguien sobreescribió mis pixels?"
- "Repara los pixels que me borraron"
- "Dibuja un cuadrado 5×5 rojo en la esquina superior izquierda"
