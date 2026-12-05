// ADD A VIDEO: upload to the shared Drive folder (Anyone with the link: Viewer), copy the file ID
// from its share link (/file/d/<ID>/view) and add one entry below.
export type Video = { id: string; title: string; category: string; tags: string[]; aspect: "16/9" | "9/16" | "1/1"; duration?: string };
const g = (id: string, title: string): Video => ({ id, title, category: "Gaming", tags: ["Gaming", "Long-Form"], aspect: "16/9" });
export const videos: Video[] = [
  g("1N3I2FAinvUYo4sDctNBXGqUnyWW6s_zr", "GTA 6 Ultimate Edition Leaks Breakdown"),
  g("1w0IE_UY3wMqbyPacDQYnQPa1ol2n_vRT", "GTA 6 vs. GTA 5: Insane Details Comparison"),
  g("1ii1GXraiDuIFvdMgBb29n2IAzEXkPxhP", "I Opened a Petrol Pump in VR!"),
  g("1DWBS2G5Ry50vXd2FRThqReLFk2FMUPOH", "I Received a Gaming Mystery Box!"),
  g("1B-YkIrIf-pfL-RF4qRaoMJBHx-VodDak", "Minecraft But You Can Travel 1,000,000 Blocks!"),
  g("17b-GpO8WqNE_zz71GO3abjRciXHvH0UM", "How to Become a Minecraft YouTuber"),
];
export const thumb = (id: string) => `https://drive.google.com/thumbnail?id=${id}&sz=w1000`;
export const preview = (id: string) => `https://drive.google.com/file/d/${id}/preview`;
