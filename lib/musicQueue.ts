export type ShuffleCheckpoint = {
  videoId: string;
  seconds: number;
  played: string[];
  remaining: string[];
};

type Random = () => number;

function shuffle(ids: string[], random: Random): string[] {
  const result = [...ids];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.min(i, Math.max(0, Math.floor(random() * (i + 1))));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function newShuffleCheckpoint(ids: readonly string[], current = ids[0], seconds = 0, random: Random = Math.random): ShuffleCheckpoint {
  if (!ids.length) throw new Error("A shuffle cycle needs at least one media identifier");
  const videoId = ids.includes(current) ? current : ids[0];
  return {
    videoId,
    seconds: Number.isFinite(seconds) && seconds >= 0 ? seconds : 0,
    played: [videoId],
    remaining: shuffle(ids.filter(id => id !== videoId), random),
  };
}

/** Migrate the old current-track/seconds checkpoint and reject malformed
 * saved queues. A valid cycle partitions the unchanged configured media IDs. */
export function normalizeShuffleCheckpoint(ids: readonly string[], value: unknown, random: Random = Math.random): ShuffleCheckpoint {
  if (value && typeof value === "object") {
    const entry = value as Partial<ShuffleCheckpoint>;
    if (typeof entry.videoId === "string" && ids.includes(entry.videoId) &&
        typeof entry.seconds === "number" && Number.isFinite(entry.seconds) && entry.seconds >= 0) {
      const { videoId, seconds, played, remaining } = entry;
      if (Array.isArray(played) && Array.isArray(remaining)) {
        const all = [...played, ...remaining];
        if (played.includes(videoId) && all.length === ids.length && new Set(all).size === ids.length && all.every(id => typeof id === "string" && ids.includes(id))) {
          return { videoId, seconds, played: [...played], remaining: [...remaining] };
        }
      }
      return newShuffleCheckpoint(ids, videoId, seconds, random);
    }
  }
  return newShuffleCheckpoint(ids, ids[0], 0, random);
}

export function selectShuffleTrack(ids: readonly string[], checkpoint: ShuffleCheckpoint, videoId: string, random: Random = Math.random): ShuffleCheckpoint {
  const current = normalizeShuffleCheckpoint(ids, checkpoint, random);
  if (!ids.includes(videoId) || current.videoId === videoId) return current;
  return {
    videoId, seconds: 0,
    played: current.played.includes(videoId) ? current.played : [...current.played, videoId],
    remaining: current.remaining.filter(id => id !== videoId),
  };
}

export function advanceShuffleTrack(ids: readonly string[], checkpoint: ShuffleCheckpoint, random: Random = Math.random): ShuffleCheckpoint {
  const current = normalizeShuffleCheckpoint(ids, checkpoint, random);
  let remaining = [...current.remaining];
  let played = [...current.played];
  if (!remaining.length) {
    // Start a complete new shuffled round; avoid immediate repetition across
    // adjacent rounds (except for a one-item list).
    remaining = shuffle([...ids], random);
    if (remaining.length > 1 && remaining[0] === current.videoId) {
      const swap = remaining.findIndex(id => id !== current.videoId);
      [remaining[0], remaining[swap]] = [remaining[swap], remaining[0]];
    }
    played = [];
  }
  const videoId = remaining.shift()!;
  return {videoId, seconds: 0, played: [...played, videoId], remaining};
}
