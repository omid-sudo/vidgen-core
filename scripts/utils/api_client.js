class ApiClient {
  constructor(baseUrl = process.env.API_URL || "http://localhost:3000") {
    this.baseUrl = baseUrl;
  }

  async request(path, method = "GET", body = null) {
    const opts = { method, headers: { "Content-Type": "application/json" } };
    if (body) opts.body = JSON.stringify(body);

    const resp = await fetch(`${this.baseUrl}${path}`, opts);
    const data = await resp.json();

    if (!resp.ok) {
      throw new Error(`API Error ${resp.status}: ${data.error || "Unknown"}`);
    }
    return data;
  }

  get(path) { return this.request(path); }
  post(path, body) { return this.request(path, "POST", body); }
  patch(path, body) { return this.request(path, "PATCH", body); }
}

module.exports = { ApiClient };
