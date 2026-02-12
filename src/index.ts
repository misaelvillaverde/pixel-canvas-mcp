import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// ─── Configuración ────────────────────────────────────────
// Reemplaza con tu API key (la obtuviste en https://pixels.misael.software/seats)
const API_URL = "https://pixels.misael.software";
const API_KEY = "TU-API-KEY-AQUI";

// ─── Helper para llamadas al API ──────────────────────────
async function apiCall(method: string, endpoint: string, body?: unknown) {
  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  return res.json();
}

// ─── MCP Server ───────────────────────────────────────────
const server = new McpServer({
  name: "pixel-canvas",
  version: "1.0.0",
});

// ═══════════════════════════════════════════════════════════
// FASE 1 — Endpoints Base
// Docs: https://gist.github.com/misaelvillaverde/7eb88f9ec417beba941967dbb15db386
// ═══════════════════════════════════════════════════════════

// ✅ EJEMPLO — Esta tool ya está implementada. Úsala como referencia.
server.tool(
  "get_my_info",
  "Get your player info: name, pixels placed, pixels on board, and cooldown status",
  {},
  async () => {
    const data = await apiCall("GET", "/api/me");
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    };
  }
);

// TODO: place_pixel
// Coloca un pixel en el canvas
// Endpoint: POST /api/pixel
// Body: { x, y, color }
// Parámetros:
//   - x: número entero 0-127
//   - y: número entero 0-127
//   - color: string (hex "#FF0000" o nombre "red", "blue", "green", etc.)
// Hint: z.number().int().min(0).max(127) para x e y

// TODO: get_canvas
// Obtiene el canvas completo (128x128)
// Endpoint: GET /api/canvas
// Sin parámetros

// TODO: get_area
// Obtiene una sección del canvas alrededor de un punto
// Endpoint: GET /api/canvas/area?x=N&y=N&radius=N
// Parámetros: x, y, radius

// ═══════════════════════════════════════════════════════════
// FASE 2 — Endpoints de Inteligencia
// Docs: https://gist.github.com/misaelvillaverde/23191017f10c00efb286c3ef91fc09d7
// (Se habilitan cuando el instructor activa la Fase 2)
// ═══════════════════════════════════════════════════════════

// TODO: get_leaderboard
// Ranking de jugadores por pixels activos
// Endpoint: GET /api/leaderboard

// TODO: get_activity
// Últimas colocaciones en el canvas
// Endpoint: GET /api/activity?limit=N
// Parámetro opcional: limit (1-100, default 20)

// TODO: get_player_pixels
// Pixels de un jugador específico
// Endpoint: GET /api/canvas/player/:name
// Parámetro: name (string)

// ═══════════════════════════════════════════════════════════
// FASE 3 — Endpoints Avanzados
// Docs: https://gist.github.com/misaelvillaverde/db673b525a1216abf9bc4e555cd2e98b
// (Se habilitan cuando el instructor activa la Fase 3)
// ═══════════════════════════════════════════════════════════

// TODO: get_threats
// Tus pixels que fueron sobreescritos en los últimos 5 min
// Endpoint: GET /api/threats

// TODO: batch_place
// Coloca hasta 5 pixels en una sola llamada
// Endpoint: POST /api/pixel/batch
// Body: { pixels: [{ x, y, color }, ...] }

// ─── Iniciar servidor ────────────────────────────────────
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Pixel Canvas MCP running on stdio");
}

main().catch(console.error);
