export function detectLegalType(text: string, filename: string): string {
  const lower = text.toLowerCase() + " " + filename.toLowerCase();

  // Statutes / Codes
  if (/\b\d+\s*u\.?s\.?c\.?\b/.test(lower) || /code|statute|ordinance/.test(lower)) {
    return "Statute";
  }

  // Trusts
  if (/trust\s+agreement|trust\s+instrument|trustee|beneficiary/.test(lower)) {
    return "Trust Instrument";
  }

  // Deeds
  if (/warranty\s+deed|quitclaim\s+deed|property\s+description/.test(lower)) {
    return "Deed";
  }

  // County Notices
  if (/notice|delinquent|hearing|county|assessment/.test(lower)) {
    return "County Notice";
  }

  // Tax Documents
  if (/tax\s+bill|assessment|exemption|irs|501/.test(lower)) {
    return "Tax Document";
  }

  // Administrative / Agency Docs
  if (/administrative|regulation|rule|agency|compliance/.test(lower)) {
    return "Administrative Document";
  }

  // Affidavits
  if (/affidavit|sworn|notary/.test(lower)) {
    return "Affidavit";
  }

  // Default fallback
  return "Unknown Legal Document";
}
