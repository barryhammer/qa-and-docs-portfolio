const http = require('http');

const PORT = process.env.PORT || 3000;
const EXPECTED_API_KEY = process.env.API_KEY || 'demo-api-key';

// In-memory data stores
const contentStore = new Map();
const usersStore = new Map();
const flagsStore = new Map();

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data, null, 2));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const { method } = req;
  const urlPath = (req.url || '').split('?')[0];

  // Health check endpoint (no auth required)
  if (method === 'GET' && urlPath === '/health') {
    return sendJson(res, 200, {
      status: 'ok',
      counts: {
        content: contentStore.size,
        users: usersStore.size,
        flags: flagsStore.size
      }
    });
  }

  // Optional API key check (matches x-api-key header)
  const apiKey = req.headers['x-api-key'];
  if (!apiKey || apiKey !== EXPECTED_API_KEY) {
    return sendJson(res, 401, {
      error: 'Unauthorized',
      message: 'Missing or invalid x-api-key header'
    });
  }

  let body;
  try {
    body = await readBody(req);
  } catch (err) {
    return sendJson(res, 400, { error: 'Bad Request', message: err.message });
  }

  // --- /v3/content/image ---
  if (urlPath === '/v3/content/image') {
    if (method === 'POST') {
      if (!body.content_id || !body.content_id.trim()) {
        return sendJson(res, 400, { error: 'content_id is required and cannot be blank' });
      }
      contentStore.set(body.content_id, { type: 'image', ...body });
      return sendJson(res, 201, {
        status: 'created',
        content_id: body.content_id,
        user_id: body.user_id || null,
        data: contentStore.get(body.content_id)
      });
    }
    if (method === 'PUT') {
      if (!body.content_id || !contentStore.has(body.content_id)) {
        return sendJson(res, 404, { error: 'Image content not found', content_id: body.content_id });
      }
      const existing = contentStore.get(body.content_id);
      const updated = { ...existing, ...body };
      contentStore.set(body.content_id, updated);
      return sendJson(res, 200, {
        status: 'updated',
        content_id: body.content_id,
        data: updated
      });
    }
    if (method === 'DELETE') {
      if (!body.content_id || !contentStore.has(body.content_id)) {
        return sendJson(res, 404, { error: 'Image content not found', content_id: body.content_id });
      }
      contentStore.delete(body.content_id);
      return sendJson(res, 200, {
        status: 'deleted',
        content_id: body.content_id
      });
    }
  }

  // --- /v3/content/audio ---
  if (urlPath === '/v3/content/audio' && method === 'POST') {
    if (!body.content_id || !body.content_id.trim()) {
      return sendJson(res, 400, {
        error: 'Validation Error',
        message: 'content_id cannot be blank'
      });
    }
    contentStore.set(body.content_id, { type: 'audio', ...body });
    return sendJson(res, 201, {
      status: 'created',
      content_id: body.content_id,
      data: contentStore.get(body.content_id)
    });
  }

  // --- /v3/content/video ---
  if (urlPath === '/v3/content/video' && method === 'POST') {
    if (!body.content_id || !body.content_id.trim()) {
      return sendJson(res, 400, {
        error: 'Validation Error',
        message: 'content_id is required'
      });
    }
    contentStore.set(body.content_id, { type: 'video', ...body });
    return sendJson(res, 201, {
      status: 'created',
      content_id: body.content_id,
      data: contentStore.get(body.content_id)
    });
  }

  // --- /v3/content/text (async) & /sync/v3/content/text (sync) ---
  if (urlPath === '/v3/content/text' || urlPath === '/sync/v3/content/text') {
    const isSync = urlPath.startsWith('/sync/');
    if (method === 'POST') {
      if (!body.content_id || !body.content_id.trim()) {
        return sendJson(res, 400, { error: 'content_id is required' });
      }
      if (!body.text || typeof body.text !== 'string') {
        return sendJson(res, 400, { error: 'text string is required' });
      }
      contentStore.set(body.content_id, { type: 'text', ...body });
      return sendJson(res, isSync ? 200 : 202, {
        status: isSync ? 'analyzed' : 'accepted',
        mode: isSync ? 'sync' : 'async',
        content_id: body.content_id,
        text_length: body.text.length
      });
    }
    if (method === 'PUT') {
      if (!body.content_id || !contentStore.has(body.content_id)) {
        return sendJson(res, 404, { error: 'Text content not found', content_id: body.content_id });
      }
      const existing = contentStore.get(body.content_id);
      const updated = { ...existing, ...body };
      contentStore.set(body.content_id, updated);
      return sendJson(res, 200, {
        status: 'updated',
        content_id: body.content_id,
        data: updated
      });
    }
    if (method === 'DELETE') {
      if (!body.content_id || !contentStore.has(body.content_id)) {
        return sendJson(res, 404, { error: 'Text content not found', content_id: body.content_id });
      }
      contentStore.delete(body.content_id);
      return sendJson(res, 200, {
        status: 'deleted',
        content_id: body.content_id
      });
    }
  }

  // --- /v3/flags ---
  if (urlPath === '/v3/flags' && method === 'POST') {
    if (!body.flag_id || !body.flagged_user_id) {
      return sendJson(res, 400, {
        error: 'Validation Error',
        message: 'flag_id and flagged_user_id are required'
      });
    }
    flagsStore.set(body.flag_id, { ...body });
    return sendJson(res, 201, {
      status: 'flagged',
      flag_id: body.flag_id,
      data: flagsStore.get(body.flag_id)
    });
  }

  // --- /v3/users/upsert ---
  if (urlPath === '/v3/users/upsert') {
    if (!Array.isArray(body.users)) {
      return sendJson(res, 400, { error: 'users array is required' });
    }

    if (method === 'POST' || method === 'PUT') {
      if (body.users.length > 50) {
        return sendJson(res, 400, {
          error: 'Batch Limit Exceeded',
          message: `Maximum of 50 users allowed per request; received ${body.users.length}`
        });
      }
      const results = [];
      const errors = [];

      body.users.forEach((user, idx) => {
        if (!user.user_id || !String(user.user_id).trim()) {
          errors.push({ index: idx, error: 'user_id is required and cannot be blank' });
        } else {
          const existing = usersStore.get(user.user_id) || {};
          usersStore.set(user.user_id, { ...existing, ...user });
          results.push(user.user_id);
        }
      });

      const statusCode = errors.length > 0 ? 207 : (method === 'POST' ? 201 : 200);
      return sendJson(res, statusCode, {
        status: errors.length > 0 ? 'partial_success' : (method === 'POST' ? 'upserted' : 'updated'),
        processed: results.length,
        errors
      });
    }

    if (method === 'GET') {
      const found = [];
      const missing = [];
      body.users.forEach(u => {
        if (usersStore.has(u.user_id)) {
          found.push(usersStore.get(u.user_id));
        } else {
          missing.push(u.user_id);
        }
      });
      return sendJson(res, missing.length > 0 && found.length === 0 ? 404 : 200, {
        found,
        missing
      });
    }

    if (method === 'DELETE') {
      const deleted = [];
      const missing = [];
      body.users.forEach(u => {
        if (usersStore.delete(u.user_id)) {
          deleted.push(u.user_id);
        } else {
          missing.push(u.user_id);
        }
      });
      return sendJson(res, 200, {
        status: 'deleted',
        deleted,
        missing
      });
    }
  }

  return sendJson(res, 404, { error: 'Not Found', method, path: urlPath });
});

server.listen(PORT, () => {
  console.log(`Mock QA API server running at http://localhost:${PORT}`);
  console.log(`Using API key: ${EXPECTED_API_KEY} (set API_KEY env var to override)`);
});
