/** Procedural forest wind and birdsong shared by the Twin and Talking Trees. */
export function createForestSoundscape(frequency, volume) {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) throw new Error("Web Audio is unavailable");

  const context = new AudioContext();
  let timer;
  const close = () => {
    window.clearInterval(timer);
    if (context.state !== "closed") context.close().catch(() => {});
  };

  try {
    const samples = context.sampleRate * 3;
    const buffer = context.createBuffer(1, samples, context.sampleRate);
    const channel = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < samples; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      channel[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.03;
      b6 = white * 0.115926;
    }

    const wind = context.createBufferSource();
    wind.buffer = buffer;
    wind.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = frequency;
    filter.Q.value = 1.8;
    const windGain = context.createGain();
    windGain.gain.value = 0.18;
    const output = context.createGain();
    output.gain.value = volume;
    wind.connect(filter);
    filter.connect(windGain);
    windGain.connect(output);
    output.connect(context.destination);
    wind.start(0);

    timer = window.setInterval(() => {
      if (document.hidden || context.state === "suspended" || context.state === "closed") return;
      const now = context.currentTime;
      const bird = context.createOscillator();
      const birdGain = context.createGain();
      bird.type = "sine";
      bird.frequency.setValueAtTime(2950, now);
      bird.frequency.exponentialRampToValueAtTime(2620, now + 0.22);
      bird.frequency.setValueAtTime(2340, now + 0.28);
      bird.frequency.exponentialRampToValueAtTime(2280, now + 0.55);
      birdGain.gain.setValueAtTime(0.0001, now);
      birdGain.gain.linearRampToValueAtTime(0.025, now + 0.05);
      birdGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      bird.connect(birdGain);
      birdGain.connect(output);
      bird.onended = () => {
        bird.disconnect();
        birdGain.disconnect();
      };
      bird.start(now);
      bird.stop(now + 0.65);
    }, 3600);

    const ready = context.state === "suspended" ? context.resume() : Promise.resolve();
    return { output, filter, context, ready, close };
  } catch (error) {
    close();
    throw error;
  }
}
