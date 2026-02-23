// lib/mock-services.ts — Stubs for meeting links, emails, and calendar invites

/**
 * Generate a mock video conferencing link.
 * In production, replace with Zoom/Google Meet API integration.
 */
export function generateMeetingLink(): string {
    const id = Math.random().toString(36).substring(2, 10);
    const link = `https://meet.gbguide.pk/session-${id}`;
    console.log(`[MOCK] 🎥 Meeting link generated: ${link}`);
    return link;
}

interface BookingEmailData {
    clientName: string;
    clientEmail: string;
    expertName: string;
    expertEmail: string;
    scheduledAt: Date;
    durationMinutes: number;
    meetingLink: string;
    totalAmount: number;
}

/**
 * Send booking confirmation emails to both client and expert.
 * In production, replace with Resend/SendGrid integration.
 */
export function sendBookingConfirmationEmail(data: BookingEmailData): void {
    console.log(`\n[MOCK] 📧 ═══ BOOKING CONFIRMATION EMAILS ═══`);
    console.log(`  → TO CLIENT: ${data.clientName} <${data.clientEmail}>`);
    console.log(`    Subject: Your GB Guide consultation is confirmed!`);
    console.log(`    Date: ${data.scheduledAt.toISOString()}`);
    console.log(`    Duration: ${data.durationMinutes} minutes`);
    console.log(`    Expert: ${data.expertName}`);
    console.log(`    Meeting: ${data.meetingLink}`);
    console.log(`    Amount: $${data.totalAmount.toFixed(2)}`);
    console.log(`  → TO EXPERT: ${data.expertName} <${data.expertEmail}>`);
    console.log(`    Subject: New consultation booking from ${data.clientName}`);
    console.log(`[MOCK] ═══════════════════════════════════════\n`);
}

/**
 * Create calendar invites for both parties.
 * In production, replace with Google Calendar API.
 */
export function createCalendarInvite(data: BookingEmailData): void {
    console.log(`[MOCK] 📅 Calendar invite created:`);
    console.log(`  Event: GB Guide Consultation — ${data.clientName} × ${data.expertName}`);
    console.log(`  When: ${data.scheduledAt.toISOString()} (${data.durationMinutes}min)`);
    console.log(`  Link: ${data.meetingLink}`);
}
