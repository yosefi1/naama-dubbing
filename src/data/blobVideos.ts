/**
 * Web-quality demo videos on Vercel Blob (CRF 19 + faststart).
 * Masters stay local / offline; site serves these lighter encodes.
 * Local fallback keeps localhost working from /public/demos/web.
 *
 * ?v=web1 busts CDN/browser cache after re-upload.
 */
export const blobVideos: Partial<
  Record<"maleficent" | "atlantis" | "mother-gothel" | "owl-house", string>
> = {
  maleficent:
    "https://gjtmb6zcr0uy60bf.public.blob.vercel-storage.com/demos/maleficent.mp4?v=web1",
  atlantis:
    "https://gjtmb6zcr0uy60bf.public.blob.vercel-storage.com/demos/atlantis.mp4?v=web1",
  "mother-gothel":
    "https://gjtmb6zcr0uy60bf.public.blob.vercel-storage.com/demos/mother-gothel.mp4?v=web1",
  "owl-house":
    "https://gjtmb6zcr0uy60bf.public.blob.vercel-storage.com/demos/owl-house.mp4?v=web1",
};

export function videoUrl(
  id: keyof typeof blobVideos,
  localPath: string,
): string {
  const remote = blobVideos[id];
  return remote && remote.length > 0 ? remote : localPath;
}
