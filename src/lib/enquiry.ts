export type EnquiryState = { ok: boolean; message: string; errors?: Record<string, string> };

export const enquiryCategories = [
  ['property_enquiry', 'Property enquiry'],
  ['viewing_request', 'Request a viewing'],
  ['consultation', 'Request a consultation'],
  ['general', 'General question'],
  ['agent_contact', 'Contact an agent'],
] as const;
