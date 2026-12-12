const HTML_PAGE = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AloozStorage API Connection Tester</title>
  <style>
    :root {
      --bg: #0f1117;
      --card: #171a23;
      --border: #282d3d;
      --text: #eef1f7;
      --muted: #9aa3b8;
      --accent: #6c7cff;
      --accent-hover: #5868f5;
      --ok-bg: rgba(34, 197, 94, 0.14);
      --ok-border: rgba(34, 197, 94, 0.45);
      --ok-text: #86efac;
      --err-bg: rgba(239, 68, 68, 0.14);
      --err-border: rgba(239, 68, 68, 0.45);
      --err-text: #fca5a5;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 20px 14px 48px;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.5;
    }

    .container {
      max-width: 640px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 18px;
    }

    h1 {
      margin: 0 0 6px;
      font-size: 1.35rem;
    }

    h2 {
      margin: 0 0 6px;
      font-size: 1.1rem;
    }

    p.sub {
      margin: 0 0 14px;
      color: var(--muted);
      font-size: 0.92rem;
    }

    label {
      display: block;
      font-size: 0.88rem;
      color: var(--muted);
      margin-bottom: 6px;
    }

    input[type="url"] {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: #10131b;
      color: var(--text);
      font-size: 0.95rem;
      margin-bottom: 12px;
    }

    button {
      width: 100%;
      padding: 11px 14px;
      border: 0;
      border-radius: 10px;
      background: var(--accent);
      color: #fff;
      font-size: 0.95rem;
      font-weight: 600;
      cursor: pointer;
    }

    button:hover:not(:disabled) {
      background: var(--accent-hover);
    }

    button:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    .status-box {
      margin-top: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: #10131b;
      font-size: 0.9rem;
      word-break: break-word;
    }

    .status-box.ok {
      background: var(--ok-bg);
      border-color: var(--ok-border);
      color: var(--ok-text);
    }

    .status-box.err {
      background: var(--err-bg);
      border-color: var(--err-border);
      color: var(--err-text);
    }

    .upload-grid {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .slot {
      border: 1px solid var(--border);
      background: #12151e;
      border-radius: 12px;
      padding: 14px;
    }

    .slot-title {
      font-weight: 700;
      margin-bottom: 2px;
    }

    .slot-hint {
      font-size: 0.8rem;
      color: var(--muted);
      margin-bottom: 10px;
    }

    input[type="file"] {
      width: 100%;
      margin-bottom: 10px;
      color: var(--muted);
      font-size: 0.88rem;
    }

    pre {
      margin: 0;
      white-space: pre-wrap;
      word-break: break-all;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 0.82rem;
      color: #cbd5e1;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="card">
      <h1>AloozStorage API Connection Tester</h1>
      <p class="sub">Worker Secret (/upload) ব্যবহার করে Pic, Video এবং Zip ফাইল আপলোড যাচাই করুন।</p>

      <label for="workerUrl">Worker API URL</label>
      <input
        id="workerUrl"
        type="url"
        value="https://aloozstorage.alozfam.workers.dev"
        placeholder="https://aloozstorage.alozfam.workers.dev"
      />

      <button id="checkBtn" type="button">1. Check API Connection</button>
      <div id="connStatus" class="status-box">স্ট্যাটাস এখনো যাচাই করা হয়নি।</div>
    </div>

    <div class="card">
      <h2>2. Test File Uploads (Pic / Vdo / Zip)</h2>
      <p class="sub">যেকোনো ক্যাটাগরি থেকে ফাইল বেছে আপলোড বাটনে চাপুন (সর্বোচ্চ 20 MB)।</p>

      <div class="upload-grid">
        <div class="slot">
          <div class="slot-title">Picture (Pic)</div>
          <div class="slot-hint">JPG, PNG, WEBP, GIF</div>
          <input id="picFile" type="file" accept="image/*" />
          <button id="uploadPicBtn" type="button">Upload Pic</button>
        </div>

        <div class="slot">
          <div class="slot-title">Video (Vdo)</div>
          <div class="slot-hint">MP4, WEBM, MOV</div>
          <input id="vdoFile" type="file" accept="video/*" />
          <button id="uploadVdoBtn" type="button">Upload Vdo</button>
        </div>

        <div class="slot">
          <div class="slot-title">Archive / File (Zip)</div>
          <div class="slot-hint">ZIP, RAR, PDF, Any</div>
          <input id="zipFile" type="file" />
          <button id="uploadZipBtn" type="button">Upload Zip</button>
        </div>
      </div>

      <div id="uploadStatus" class="status-box" style="margin-top: 14px;">
        <pre id="uploadOutput">কোনো ফাইল আপলোড করা হয়নি।</pre>
      </div>
    </div>
  </div>

  <script>
    const workerUrlInput = document.getElementById("workerUrl");
    const checkBtn = document.getElementById("checkBtn");
    const connStatus = document.getElementById("connStatus");
    const uploadOutput = document.getElementById("uploadOutput");
    const uploadStatusBox = document.getElementById("uploadStatus");

    function getTargetWorkerUrl() {
      return (workerUrlInput.value || "https://aloozstorage.alozfam.workers.dev")
        .trim()
        .replace(/\\/+$/, "");
    }

    function setConnMessage(msg, type = "") {
      connStatus.textContent = msg;
      connStatus.className = "status-box" + (type ? \` \${type}\` : "");
    }

    function setUploadMessage(payload, type = "") {
      uploadOutput.textContent = typeof payload === "string"
        ? payload
        : JSON.stringify(payload, null, 2);
      uploadStatusBox.className = "status-box" + (type ? \` \${type}\` : "");
    }

    async function uploadViaWorkerProxy(file, targetWorkerUrl) {
      const formData = new FormData();
      formData.append("file", file);

      const endpoint = \`/upload?target=\${encodeURIComponent(targetWorkerUrl)}\`;
      const res = await fetch(endpoint, {
        method: "POST",
        body: formData
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || \`Upload failed (\${res.status})\`);
      }
      return data;
    }

    checkBtn.addEventListener("click", async () => {
      const baseUrl = getTargetWorkerUrl();
      checkBtn.disabled = true;
      setConnMessage("কানেকশন যাচাই করা হচ্ছে...");

      try {
        const res = await fetch(\`\${baseUrl}/\`, { method: "GET" });
        const text = await res.text();
        if (!res.ok) {
          throw new Error(\`HTTP \${res.status}: \${text}\`);
        }
        setConnMessage(\`API অনলাইন আছে: \${text}\`, "ok");
      } catch (err) {
        setConnMessage(\`কানেকশন ব্যর্থ: \${err.message}\`, "err");
      } finally {
        checkBtn.disabled = false;
      }
    });

    async function handleSlotUpload(inputEl, buttonEl) {
      const file = inputEl.files?.[0];
      if (!file) {
        setUploadMessage("আগে একটি ফাইল নির্বাচন করুন।", "err");
        return;
      }

      const targetUrl = getTargetWorkerUrl();
      buttonEl.disabled = true;
      setUploadMessage(\`"\${file.name}" আপলোড হচ্ছে...\`);

      try {
        const data = await uploadViaWorkerProxy(file, targetUrl);
        setUploadMessage(data, "ok");
      } catch (err) {
        setUploadMessage(\`Error: \${err.message}\`, "err");
      } finally {
        buttonEl.disabled = false;
      }
    }

    document.getElementById("uploadPicBtn").addEventListener("click", (e) => {
      handleSlotUpload(document.getElementById("picFile"), e.currentTarget);
    });

    document.getElementById("uploadVdoBtn").addEventListener("click", (e) => {
      handleSlotUpload(document.getElementById("vdoFile"), e.currentTarget);
    });

    document.getElementById("uploadZipBtn").addEventListener("click", (e) => {
      handleSlotUpload(document.getElementById("zipFile"), e.currentTarget);
    });
  </script>
</body>
</html>`;

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === "/upload" && req.method === "POST") {
      const apiKey = (env.ALOOZ_API_KEY || "").trim();
      if (!apiKey) {
        return new Response(JSON.stringify({ error: "ALOOZ_API_KEY secret is not set" }), {
          status: 500,
          headers: { "Content-Type": "application/json" }
        });
      }

      const targetUrl = (url.searchParams.get("target") || "https://aloozstorage.alozfam.workers.dev")
        .trim()
        .replace(/\/+$/, "");

      const headers = new Headers();
      headers.set("X-API-Key", apiKey);
      if (req.headers.get("Content-Type")) {
        headers.set("Content-Type", req.headers.get("Content-Type"));
      }

      const upstreamRes = await fetch(`${targetUrl}/v1/upload`, {
        method: "POST",
        headers,
        body: req.body
      });

      const bodyText = await upstreamRes.text();
      return new Response(bodyText, {
        status: upstreamRes.status,
        headers: {
          "Content-Type": upstreamRes.headers.get("Content-Type") || "application/json"
        }
      });
    }

    if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
      return new Response(HTML_PAGE, {
        status: 200,
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    }

    return new Response("Not found", { status: 404 });
  }
};
