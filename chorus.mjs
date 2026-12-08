// Schedule all three entrances on one audio clock, including gain on iOS.
export async function prepareChorusMix(ctx, tracks, lookup, signal, ended) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal.aborted) abort();
  else signal.addEventListener("abort", abort, {once: true});
  const timeout = setTimeout(abort, 22000);
  const pending = await Promise.allSettled(tracks.map(async track => {
    const url = track.localUrl || track.previewUrl || (await lookup(track, controller.signal))?.previewUrl;
    if (!url) throw Error("missing clip");
    const response = await fetch(url, {signal: controller.signal});
    if (!response.ok) throw Error("audio unavailable");
    const buffer = await ctx.decodeAudioData(await response.arrayBuffer());
    if (signal.aborted || !buffer.duration) throw Error("unavailable");
    const cue = track.localUrl
      ? Math.min(Math.max(0, buffer.duration - 30), Math.max(0, track.cue ?? buffer.duration * 0.35))
      : 0;
    const offset = Math.min(cue + (track.chorusOffset || 0), Math.max(cue, buffer.duration - 1));
    return {buffer, offset, delay: Math.min(5, Math.max(0, track.entrance || 0))};
  }));
  clearTimeout(timeout);
  signal.removeEventListener("abort", abort);
  const badIds = tracks.filter((_, i) => pending[i].status === "rejected").map(t => t.id);
  if (badIds.length) throw Object.assign(Error("chorus unavailable"), {badIds});

  let nodes = [];
  let generation = 0;
  function pause() {
    generation++;
    for (const {source, gain} of nodes) {
      source.onended = null;
      source.stop();
      source.disconnect();
      gain.disconnect();
    }
    nodes = [];
  }
  async function play() {
    pause();
    const current = generation;
    if (ctx.state !== "running") {
      let timer;
      try {
        await Promise.race([ctx.resume(), new Promise((_, reject) => {
          timer = setTimeout(() => reject(Error("tap to play")), 900);
        })]);
      } catch (error) {
        throw Object.assign(error, {autoplayBlocked: true});
      } finally {
        clearTimeout(timer);
      }
    }
    if (signal.aborted || current !== generation) throw Error("stale");
    const now = ctx.currentTime;
    let remaining = pending.length;
    for (const {value: {buffer, offset, delay}} of pending) {
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      const start = now + delay;
      const length = Math.min(buffer.duration - offset, 30 - delay);
      const fade = Math.min(0.4, length / 3);
      source.buffer = buffer;
      source.connect(gain).connect(ctx.destination);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.21, start + fade);
      gain.gain.setValueAtTime(0.21, start + length - fade);
      gain.gain.linearRampToValueAtTime(0, start + length);
      source.onended = () => {
        if (current === generation && --remaining === 0) ended();
      };
      nodes.push({source, gain});
      source.start(start, offset, length);
    }
  }
  return {play, pause, rewind: pause};
}
