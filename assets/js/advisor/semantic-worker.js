// Module worker. Only versioned static assets are fetched; the query stays in memory.
import { createEncoder, dimensions } from "../../advisor-model/encoder.mjs";

let search;

async function load(version, count) {
  const progress = value => postMessage({ progress: value });
  const base = new URL("../../advisor-model/", import.meta.url);
  const get = async (file, key) => {
    const url = new URL(file, base);
    url.searchParams.set("v", key);
    const response = await fetch(url, { mode: "same-origin" });
    if (!response.ok) throw new Error("Missing semantic asset");
    return response;
  };

  progress(1);
  const manifest = await (await get("index.json", version)).json();
  const { ids, sha256 } = manifest;
  if (version !== manifest.version || dimensions !== manifest.dimensions ||
      ids.length !== count || new Set(ids).size !== count) throw new Error("Stale semantic index");
  progress(5);
  const buffer = await (await get("vectors.bin", sha256)).arrayBuffer();
  if (buffer.byteLength !== dimensions * count * 2) throw new Error("Invalid semantic vectors");
  if (self.crypto?.subtle) {
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", buffer));
    if (Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("") !== sha256) {
      throw new Error("Semantic index mismatch");
    }
  }
  const vectors = new Int16Array(buffer);
  progress(10);
  const encode = await createEncoder(progress);
  progress(100);
  return async text => {
    // BGE v1.5 Chinese retrieval instruction, as recommended by the model card.
    const query = await encode(["为这个句子生成表示以用于检索相关文章：" + text]);
    const scores = Object.create(null);
    for (let row = 0; row < count; row++) {
      let dot = 0;
      let norm = 0;
      for (let j = 0; j < dimensions; j++) {
        const value = vectors[row * dimensions + j];
        dot += value * query[j];
        norm += value * value;
      }
      if (!norm) throw new Error("Invalid semantic row");
      scores[ids[row]] = Math.max(-1, Math.min(1, dot / Math.sqrt(norm)));
    }
    return scores;
  };
}

// Serialize calls to avoid concurrent access to a shared inference session.
let queue = Promise.resolve();
self.onmessage = ({ data }) => {
  queue = queue.then(async () => {
    const { id, version, count, text } = data;
    if (Object.hasOwn(data, "version")) search = await load(version, count);
    const scores = text ? await search(text) : undefined;
    postMessage({ id, scores });
  }).catch(() => postMessage({ id: data.id, error: "本機 AI 未能就緒，仍可使用一般選購。" }));
};
