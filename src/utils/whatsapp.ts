import { BUSINESS_INFO } from '../data/ryaffanData';

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello RYAFFAN, I would like to enquire about a construction or home improvement quotation.';
  const text = (message ?? defaultMsg).trim();
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export interface QuotationWhatsAppDetails {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  budget: string;
  preferredContact: string;
  description: string;
  photoCount?: number;
}

export function formatQuotationWhatsAppMessage(
  details: QuotationWhatsAppDetails
): string {
  const lines = [
    'Hello RYAFFAN, I would like to request a quotation:',
    '',
    `Name: ${details.fullName.trim() || 'Not specified'}`,
    `Email: ${details.email.trim() || 'Not specified'}`,
    `Phone / WhatsApp: ${details.phone.trim() || 'Not specified'}`,
    `Service: ${details.service.trim() || 'Not specified'}`,
    `Location / Suburb: ${details.location.trim() || 'Not specified'}`,
    `Estimated Budget: ${details.budget.trim() || 'Not sure yet'}`,
    `Preferred Contact: ${details.preferredContact.trim() || 'WhatsApp'}`,
    '',
    'Project Details:',
    details.description.trim() || 'Please assist with a quotation.',
  ];

  if (details.photoCount && details.photoCount > 0) {
    lines.push(
      '',
      `(Note: I have ${details.photoCount} photo${details.photoCount > 1 ? 's' : ''} ready to share here in WhatsApp.)`
    );
  }

  return lines.join('\n');
}

export interface QuickContactWhatsAppDetails {
  fullName: string;
  email: string;
  service: string;
  description: string;
}

export function formatQuickContactWhatsAppMessage(
  details: QuickContactWhatsAppDetails
): string {
  return [
    'Hello RYAFFAN, quick enquiry from your website:',
    '',
    `Name: ${details.fullName.trim()}`,
    `Email: ${details.email.trim()}`,
    `Service / Issue: ${details.service.trim()}`,
    '',
    'Message:',
    details.description.trim(),
  ].join('\n');
}
