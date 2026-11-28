// Runs OpenAI Whisper in the browser (transformers.js) so speech-to-text works without Google's service.
// The model is downloaded once from Hugging Face and then cached by the browser.
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2';

env.allowLocalModels = false;

let asr = null;
let language = 'vietnamese';
const post = msg => self.postMessage(msg);

async function load(model, device, large) {
  // large-v3-turbo: 4-bit everywhere to keep the download ~0.5 GB (GPU only).
  // Small models on WebGPU: full-precision encoder + 4-bit decoder. CPU (wasm): 8-bit everywhere.
  const dtype = large ? { encoder_model: 'q4', decoder_model_merged: 'q4' }
    : device === 'webgpu' ? { encoder_model: 'fp32', decoder_model_merged: 'q4' }
    : { encoder_model: 'q8', decoder_model_merged: 'q8' };
  asr = await pipeline('automatic-speech-recognition', model, {
    device, dtype, progress_callback: p => post({ type: 'progress', p }),
  });
  // Warm-up run so the first real chunk isn't slow.
  await asr(new Float32Array(16000), { language, task: 'transcribe' });
}

self.onmessage = async ({ data }) => {
  if (data.type === 'load') {
    language = data.language || language;
    const devices = data.large ? ['webgpu'] : data.device === 'webgpu' ? ['webgpu', 'wasm'] : ['wasm'];
    for (const device of devices) {
      try {
        await load(data.model, device, data.large);
        post({ type: 'ready', device });
        return;
      } catch (err) {
        post({ type: 'log', msg: `Không chạy được trên ${device}: ${err?.message || err}` });
      }
    }
    post({ type: 'error', msg: 'Không tải được mô hình Whisper (kiểm tra mạng ở lần tải đầu tiên).' });
  } else if (data.type === 'language') {
    language = data.language;
  } else if (data.type === 'transcribe') {
    try {
      const out = await asr(data.audio, { language, task: 'transcribe' });
      post({ type: 'result', text: out?.text || '' });
    } catch (err) {
      post({ type: 'result', text: '', err: String(err?.message || err) });
    }
  }
};
