export const WRITING_AI_PROVIDERS = {
  gemini: {
    label: 'Google Gemini',
    models: ['gemini-2.5-flash', 'gemini-2.5-pro'],
    keyUrl: 'https://aistudio.google.com/apikey'
  },
  openai: {
    label: 'OpenAI',
    models: ['gpt-4.1-mini', 'gpt-4.1', 'o4-mini'],
    keyUrl: 'https://platform.openai.com/api-keys'
  },
  anthropic: {
    label: 'Anthropic Claude',
    models: ['claude-3-5-haiku-latest', 'claude-3-7-sonnet-latest'],
    keyUrl: 'https://console.anthropic.com/settings/keys'
  },
  openrouter: {
    label: 'OpenRouter (nhiều hãng/model)',
    models: ['google/gemini-2.5-flash', 'openai/gpt-4.1-mini', 'anthropic/claude-3.5-haiku'],
    keyUrl: 'https://openrouter.ai/keys'
  },
  groq: {
    label: 'Groq',
    models: ['llama-3.3-70b-versatile', 'openai/gpt-oss-20b'],
    keyUrl: 'https://console.groq.com/keys'
  }
};

async function readJsonResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = data?.error?.message || data?.message || `HTTP ${response.status}`;
    throw new Error(`${detail} (mã ${response.status})`);
  }
  return data;
}

export async function requestWritingFeedback({ provider, model, apiKey, prompt }) {
  let response;
  let data;
  if (provider === 'gemini') {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    data = await readJsonResponse(response);
    const text = data?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('\n').trim();
    if (!text) throw new Error(data?.promptFeedback?.blockReason ? `Yêu cầu bị chặn: ${data.promptFeedback.blockReason}` : 'Gemini không trả về nội dung.');
    return text;
  }

  if (provider === 'anthropic') {
    response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({ model, max_tokens: 1800, messages: [{ role: 'user', content: prompt }] })
    });
    data = await readJsonResponse(response);
    const text = data?.content?.filter((part) => part.type === 'text').map((part) => part.text).join('\n').trim();
    if (!text) throw new Error('Claude không trả về nội dung.');
    return text;
  }

  const baseUrl = provider === 'openai'
    ? 'https://api.openai.com/v1/responses'
    : provider === 'openrouter'
      ? 'https://openrouter.ai/api/v1/chat/completions'
      : 'https://api.groq.com/openai/v1/chat/completions';
  const body = provider === 'openai'
    ? { model, input: prompt, max_output_tokens: 1800 }
    : { model, messages: [{ role: 'user', content: prompt }], max_tokens: 1800 };
  response = await fetch(baseUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      ...(provider === 'openrouter' ? { 'HTTP-Referer': window.location.origin, 'X-Title': 'Connectivity 3 Prep' } : {})
    },
    body: JSON.stringify(body)
  });
  data = await readJsonResponse(response);
  const text = provider === 'openai'
    ? (data?.output || []).flatMap((item) => item.content || []).filter((part) => part.type === 'output_text').map((part) => part.text).join('\n').trim()
    : data?.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error('Nhà cung cấp không trả về nội dung văn bản.');
  return text;
}
