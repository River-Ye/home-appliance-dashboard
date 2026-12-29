# 選購顧問的裝置端語意模型

網站使用者主動啟用語意搜尋後才會讀取模型。首次載入的未壓縮靜態檔合計約 40.87 MB，含 WASM、分詞器及目前全目錄的向量。模型使用瀏覽器的本機快取機制，清除快取或瀏覽器回收儲存空間後可能需要重新下載。查詢只送到同頁面的 Web Worker，沒有模型 API、金鑰或雲端推論。查詢只暫存在本頁記憶體，可回到前 12 次操作，按「重新選購」即可清除。商品圖片仍由既有通路提供。此功能需要以 HTTP(S) 開啟，瀏覽器需能執行 module worker 及 WebAssembly SIMD。請讓 .mjs 使用 JavaScript MIME 類型，.wasm 使用 application/wasm。只啟用單執行緒 CPU，無需 GPU、SharedArrayBuffer 或跨來源隔離。

## 靜態資產來源

- 模型來自 [BAAI/bge-small-zh-v1.5](https://huggingface.co/BAAI/bge-small-zh-v1.5/tree/7999e1d3359715c523056ef9478215996d62a620)。MIT 授權，見 bge-license.txt。採 [Xenova ONNX 轉換版本](https://huggingface.co/Xenova/bge-small-zh-v1.5/tree/75c43b069aac4d136ba6bc1122f995fedcfd2781) 的 config.json、tokenizer.json、tokenizer_config.json 及 onnx/model_int8.onnx，原樣置於 bge/。已核對上游 Git blob ID 與 LFS SHA-256。
- 分詞採 [@huggingface/tokenizers 0.3.0](https://www.npmjs.com/package/@huggingface/tokenizers/v/0.3.0) 的 `dist/tokenizers.min.mjs`，原檔存放於 `runtime/`。Apache-2.0 授權見 `tokenizers-license.txt`。只讀取本站分詞設定，使用 ONNX Runtime Web 直接執行 BGE 推論。
- [onnxruntime-web 1.31.1](https://www.npmjs.com/package/onnxruntime-web/v/1.31.1) 的 dist/ort.wasm.min.mjs、dist/ort-wasm-simd-threaded.mjs 和 dist/ort-wasm-simd-threaded.wasm 置於 runtime/。移除 JavaScript 中未發佈的 source map 註解及檔尾多餘空行。MIT 授權及第三方聲明見 ort-license.txt、ort-notices.txt。
- 以上兩份 npm 發行包均以 npm pack --ignore-scripts 取得，已核對 npm registry 的 dist.integrity。digests.json 列出隨站分發的檔案 SHA-256。更換版本時需重新核對來源與授權，更新檔案校驗值並重建索引。

## 離線建立與驗證

1. 在專案根目錄執行 `node tools/build-advisor-profiles.js`，再執行 `node tools/build-advisor-vectors.js`。使用專案現有 Playwright Chromium，攔截所有資源請求並從本機 assets 讀取檔案，不啟動常駐服務且不需下載模型。
2. 每筆取商品摘要前 128 個 UTF-16 碼元，逐筆執行 CLS pooling 和 L2 正規化。vectors.bin 按 index.json 的商品 ID 順序儲存小端序有號 16 位數值，每筆 512 維。摘要、模型與編碼器未變的商品會沿用既有向量。索引與向量損毀時可移走這兩個產物再重建。
3. `node tools/build-advisor-vectors.js --check` 檢查模型來源檔、商品清單、版本、摘要及向量。再執行 `node --test tools/test-advisor-semantic.js`，確認真實的瀏覽器推論、使用者主動啟用、取消、版本不符與離線執行。
4. 查詢加上模型說明建議的中文檢索前綴，以餘弦相似度輔助排序。相似度不代表商品一定符合需求，價格、尺寸、排除品牌等硬性條件仍由規則核對。
