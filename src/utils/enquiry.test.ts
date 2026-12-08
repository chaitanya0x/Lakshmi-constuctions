import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DIRECT_EMAIL_URL,
  DIRECT_WHATSAPP_URL,
  buildFormMailtoUrl,
  buildFormWhatsAppUrl,
  buildServiceWhatsAppUrl,
  validateEnquiryForm,
} from './enquiry';

test('validateEnquiryForm rejects empty submission with field-specific errors', () => {
  const errors = validateEnquiryForm({
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    service: '',
    description: 'short',
  });

  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
  assert.ok(errors.service);
  assert.ok(errors.description);
});

test('validateEnquiryForm accepts valid residential enquiry', () => {
  const errors = validateEnquiryForm({
    fullName: 'Ananya Sharma',
    email: 'ananya@example.com',
    phone: '+91 9876543210',
    service: 'AutoCAD 2D Floor Plans',
    description: 'Looking for a 2400 sq ft G+1 residential floor plan and elevation.',
  });

  assert.deepEqual(errors, {});
});

test('buildServiceWhatsAppUrl embeds studio number and selected service name', () => {
  const url = buildServiceWhatsAppUrl('Revit BIM Modeling');
  assert.ok(url.startsWith('https://wa.me/918099082224?text='));
  assert.ok(decodeURIComponent(url).includes('Revit BIM Modeling'));
});

test('DIRECT_WHATSAPP_URL and DIRECT_EMAIL_URL match studio requirements', () => {
  assert.ok(DIRECT_WHATSAPP_URL.startsWith('https://wa.me/918099082224?text='));
  assert.ok(decodeURIComponent(DIRECT_WHATSAPP_URL).includes('Hello S. Tarak!'));
  assert.ok(DIRECT_EMAIL_URL.startsWith('mailto:lakshmiconstructions@gmail.com?subject='));
});

test('buildFormWhatsAppUrl and buildFormMailtoUrl serialize all form details cleanly', () => {
  const payload = {
    fullName: 'Ravi Kumar',
    email: 'ravi@example.com',
    phone: '9876543210',
    service: '3D Architectural Renders',
    description: 'Need realistic exterior 3D renders for a 30x50 corner plot.',
  };

  const wa = decodeURIComponent(buildFormWhatsAppUrl(payload));
  assert.ok(wa.includes('Ravi Kumar'));
  assert.ok(wa.includes('3D Architectural Renders'));

  const mail = decodeURIComponent(buildFormMailtoUrl(payload));
  assert.ok(mail.startsWith('mailto:lakshmiconstructions@gmail.com?subject='));
  assert.ok(mail.includes('Ravi Kumar'));
  assert.ok(mail.includes('30x50 corner plot'));
});
