// Build and query the same BGE model, one sequence per call. The quantized
// graph depends on batch composition, so never pad to unrelated documents.
import { Tokenizer } from "./runtime/tokenizers.min.mjs";
import { env, InferenceSession, Tensor } from "./runtime/ort.wasm.min.mjs";

export const dimensions = 512;
const base = new URL("./", import.meta.url);
Object.assign(env.wasm, {
  wasmPaths: new URL("runtime/", base).href,
  numThreads: 1,
  proxy: false,
});

async function asset(file) {
  const response = await fetch(new URL("bge/" + file, base), { mode: "same-origin" });
  if (!response.ok) throw new Error("載入本站模型失敗");
  return response;
}

export async function createEncoder(onProgress = () => {}) {
  const [model, vocabulary, settings] = await Promise.all([
    asset("onnx/model_int8.onnx"),
    asset("tokenizer.json").then(response => response.json()),
    asset("tokenizer_config.json").then(response => response.json()),
  ]);
  const tokenizer = new Tokenizer(vocabulary, settings);
  const weights = await model.arrayBuffer();
  onProgress(80);
  const session = await InferenceSession.create(weights, { executionProviders: ["wasm"] });
  onProgress(95);

  return async texts => {
    const result = new Float32Array(texts.length * dimensions);
    for (const [row, text] of texts.entries()) {
      const { ids } = tokenizer.encode(text, { add_special_tokens: true });
      if (ids.length > settings.model_max_length) {
        // Keep the final [SEP] when a query expands into too many word pieces.
        ids[settings.model_max_length - 1] = ids.at(-1);
        ids.length = settings.model_max_length;
      }
      const shape = [1, ids.length];
      const output = await session.run({
        input_ids: new Tensor("int64", BigInt64Array.from(ids, BigInt), shape),
        attention_mask: new Tensor("int64", new BigInt64Array(ids.length).fill(1n), shape),
        token_type_ids: new Tensor("int64", new BigInt64Array(ids.length), shape),
      });
      const hidden = output.last_hidden_state;
      if (hidden.dims[2] !== dimensions) throw new Error("模型向量維度不符");
      const cls = hidden.data.subarray(0, dimensions);
      const norm = Math.sqrt(cls.reduce((sum, value) => sum + value * value, 0));
      if (!norm || !Number.isFinite(norm)) throw new Error("語意向量異常，請先使用一般選購。");
      for (let i = 0; i < dimensions; i++) result[row * dimensions + i] = cls[i] / norm;
    }
    return result;
  };
}
