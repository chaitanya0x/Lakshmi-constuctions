import { STUDIO_INFO } from '../data/studioData';

export interface EnquiryFormValues {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export const GENERAL_WHATSAPP_MESSAGE =
  'Hello S. Tarak! I visited the LAKSHMI Architects & Construction website. I am interested in your architectural and design services. I would like to discuss my project.';

export const DIRECT_WHATSAPP_URL = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
  GENERAL_WHATSAPP_MESSAGE,
)}`;

export const DIRECT_EMAIL_URL =
  'mailto:lakshmiconstructions@gmail.com?subject=Project%20Enquiry%20-%20LAKSHMI%20Architects%20%26%20Construction&body=Hello%20S.%20Tarak%2C%0A%0AI%20am%20interested%20in%20your%20architectural%20and%20design%20services.%20I%20would%20like%20to%20discuss%20my%20project.';

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  const message = `Hello S. Tarak! I visited the LAKSHMI Architects & Construction website and would like to enquire about ${serviceTitle}. Please share more details so we can discuss my project.`;
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function validateEnquiryForm(values: EnquiryFormValues): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedService = values.service.trim();
  const trimmedDescription = values.description.trim();

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  if (!trimmedService) {
    errors.service = 'Please select a service for your project.';
  }

  if (trimmedDescription.length < 10) {
    errors.description = 'Please share a brief description of your project (at least 10 characters).';
  }

  return errors;
}

export function buildFormWhatsAppUrl(values: EnquiryFormValues): string {
  const lines = [
    'Hello S. Tarak! I am submitting a project enquiry via the LAKSHMI Architects & Construction website.',
    '',
    `Name: ${values.fullName.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Selected Service: ${values.service.trim()}`,
    `Project Details: ${values.description.trim()}`,
  ];
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildFormMailtoUrl(values: EnquiryFormValues): string {
  const subject = `Project Enquiry: ${values.service.trim()} - LAKSHMI Architects & Construction`;
  const bodyLines = [
    'Hello S. Tarak,',
    '',
    'I would like to discuss a project with LAKSHMI Architects & Construction.',
    '',
    `Full Name: ${values.fullName.trim()}`,
    `Email Address: ${values.email.trim()}`,
    `Phone Number: ${values.phone.trim()}`,
    `Selected Service: ${values.service.trim()}`,
    '',
    'Project Description:',
    values.description.trim(),
  ];
  return `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    bodyLines.join('\n'),
  )}`;
}
