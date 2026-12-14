// Garde le projet Supabase actif : deux petits appels qui touchent la base, sans rien modifier.
// La clé « publishable » est publique (déjà visible dans la page du site).
const URL_ = process.env.SUPABASE_URL || "https://gcsxyzmglbdarewsyoxl.supabase.co";
const KEY = process.env.SUPABASE_ANON_KEY || "sb_publishable_oVNzrR9jCvlAtcQV65XveA_5KgEf47Q";
const H = { apikey: KEY, Authorization: "Bearer " + KEY };
module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  try {
    // 1) lecture d'une table ; 2) appel de la fonction de vérification avec un faux code (renvoie « faux », sans écriture)
    const a = await fetch(URL_ + "/rest/v1/access_codes?select=reference&limit=1", { headers: H });
    const b = await fetch(URL_ + "/rest/v1/rpc/verify_access_code", { method: "POST", headers: { ...H, "Content-Type": "application/json" }, body: JSON.stringify({ p_code: "ping-keepalive" }) });
    const ok = a.ok && b.ok;
    res.statusCode = ok ? 200 : 502;
    res.end(JSON.stringify({ ok, lecture: a.status, fonction: b.status, at: new Date().toISOString() }));
  } catch (e) {
    res.statusCode = 502;
    res.end(JSON.stringify({ ok: false }));
  }
};
