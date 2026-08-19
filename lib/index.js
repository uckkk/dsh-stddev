import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "标准差";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "stddev",
    description: "计算标准差。",
    parameters: {"numbers":{"type":"array","required":true,"items":{"type":"number"},"description":"numbers"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const arr = a.numbers, mean = arr.reduce((s, x) => s + x, 0) / arr.length; const d = arr.reduce((s, x) => s + (x - mean) ** 2, 0); return { output: Math.round(Math.sqrt(d / arr.length) * 1e6) / 1e6 }; })(args),
  }));
}

export { apply, inject, name };
