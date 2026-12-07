/* API de depoimentos do site — Vercel Blob + senha de publicação */
const TOKEN = process.env.BLOB_READ_WRITE_TOKEN;
const ADMIN = process.env.ADMIN_TOKEN;
const STORE = String(process.env.BLOB_STORE_ID || "").replace(/^store_/, "").toLowerCase();
const PATH = "site/depoimentos.json";
const PUT_URL = "https://blob.vercel-storage.com/" + PATH;
const GET_URL = "https://" + STORE + ".private.blob.vercel-storage.com/" + PATH + "?cache=0";
const AUTH = { Authorization: "Bearer " + TOKEN, "x-vercel-blob-access": "private" };

const DEFAULT = [
  { stars: 5, txt: "Viagem tranquila, ônibus impecável e motorista muito atencioso. Já fechamos a próxima excursão.", name: "Marcos S.", role: "Organizador de excursões" },
  { stars: 5, txt: "Levamos 120 colaboradores ao evento da empresa e tudo saiu no horário. Recomendo!", name: "Patrícia L.", role: "RH corporativo" },
  { stars: 5, txt: "Formatura com dois ônibus: pontualidade e segurança do começo ao fim.", name: "Lucas M.", role: "Comissão de formatura" }
];

function send(res, code, obj) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(obj));
}

function cleanList(data) {
  if (!Array.isArray(data) || !data.length || data.length > 6) return null;
  const list = data.map(function (d) {
    d = d || {};
    return {
      stars: Math.min(5, Math.max(1, parseInt(d.stars, 10) || 5)),
      txt: String(d.txt || "").slice(0, 500),
      name: String(d.name || "").slice(0, 80),
      role: String(d.role || "").slice(0, 80)
    };
  }).filter(function (d) { return d.txt || d.name; });
  return list.length ? list : null;
}

module.exports = async function handler(req, res) {
  if (req.method === "GET") {
    if (TOKEN && STORE) {
      try {
        const r = await fetch(GET_URL, { headers: AUTH });
        if (r.ok) return send(res, 200, await r.json());
      } catch (e) { /* cai nos padrões */ }
    }
    return send(res, 200, DEFAULT);
  }

  if (req.method === "PUT" || req.method === "POST") {
    let body = req.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch (e) { body = null; }
    }
    const token = req.headers["x-admin-token"];
    if (!ADMIN || !token || token !== ADMIN) return send(res, 401, { error: "Senha incorreta." });

    const list = cleanList(body && body.data);
    if (!list) return send(res, 400, { error: "Lista inválida (1 a 6 depoimentos)." });
    if (!TOKEN) return send(res, 500, { error: "Banco não configurado na Vercel." });

    try {
      const r = await fetch(PUT_URL, {
        method: "PUT",
        headers: Object.assign({}, AUTH, {
          "Content-Type": "application/json",
          "x-add-random-suffix": "0"
        }),
        body: JSON.stringify(list)
      });
      if (!r.ok) return send(res, 502, { error: "Falha ao gravar no banco (" + r.status + ")." });
      return send(res, 200, { ok: true, count: list.length });
    } catch (e) {
      return send(res, 502, { error: "Falha ao gravar no banco." });
    }
  }

  return send(res, 405, { error: "Método não permitido." });
};
