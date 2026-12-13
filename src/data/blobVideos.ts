/**
 * Full-quality demo videos on Vercel Blob (GitHub blocks files >100MB).
 * Local fallback keeps localhost working from /public/demos.
 */
export const blobVideos: Partial<
  Record<"maleficent" | "atlantis" | "mother-gothel" | "owl-house", string>
> = {
  maleficent:
    "https://gjtmb6zcr0uy60bf.public.blob.vercel-storage.com/demos/maleficent.mp4",
  atlantis:
    "https://gjtmb6zcr0uy60bf.public.blob.vercel-storage.com/demos/atlantis.mp4",
  "mother-gothel":
    "https://gjtmb6zcr0uy60bf.public.blob.vercel-storage.com/demos/mother-gothel.mp4",
  "owl-house":
    "https://gjtmb6zcr0uy60bf.public.blob.vercel-storage.com/demos/owl-house.mp4",
};

export function videoUrl(
  id: keyof typeof blobVideos,
  localPath: string,
): string {
  const remote = blobVideos[id];
  return remote && remote.length > 0 ? remote : localPath;
}
