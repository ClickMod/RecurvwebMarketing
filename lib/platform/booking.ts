/**
 * Booking tool connection. Empty until a calendar link or embed is supplied.
 */
export function getBookingEmbedUrl(): string | null {
  const url = process.env.PLATFORM_BOOKING_EMBED_URL?.trim();
  return url ? url : null;
}
