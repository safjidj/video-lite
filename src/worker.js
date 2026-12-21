export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== "/api/stt" || req.method !== "POST") return new Response("Not found", { status: 404 });
    if (!env.APP_KEY || req.headers.get("x-key") !== env.APP_KEY) return new Response("Sai mật khẩu", { status: 401 });
    const buf = new Uint8Array(await req.arrayBuffer());
    if (buf.length > 1_100_000) return new Response("Đoạn âm thanh quá lớn", { status: 413 });
    let s = "";
    for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode(...buf.subarray(i, i + 32768));
    const input = { audio: btoa(s), task: "transcribe", vad_filter: true };
    const lang = url.searchParams.get("lang");
    if (["vi", "en", "ja"].includes(lang)) input.language = lang;
    try {
      const r = await env.AI.run("@cf/openai/whisper-large-v3-turbo", input);
      return Response.json({ segments: r.segments || [], text: r.text || "" });
    } catch (e) {
      return new Response("Lỗi Workers AI: " + e.message, { status: 502 });
    }
  },
};
