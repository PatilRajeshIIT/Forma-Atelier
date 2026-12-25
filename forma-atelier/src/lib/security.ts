import { APPROVED_NOETILUX_CONTACT } from '../config/brand';

// Separate NON-GLOBAL regexes for .test() checks (avoids stateful RegExp.lastIndex bugs)
const HAS_ANY_CONTROL_CHAR_RE = /[\u0000-\u001F\u007F]/;
const HAS_NON_NEWLINE_CONTROL_CHAR_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
const HAS_CRLF_RE = /[\r\n]/;
const HAS_ENCODED_CONTROL_CHAR_RE = /%(?:0[0-9a-fA-F]|1[0-9a-fA-F]|7[fF])/;
const HAS_ENCODED_CRLF_RE = /%(?:0[aAdD])/;
const HAS_ENCODED_TRAVERSAL_RE = /%2[eE]|%2[fF]|%5[cC]/;

// Separate GLOBAL regexes strictly for .replace() sanitization
const STRIP_NON_NEWLINE_CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const STRIP_SINGLELINE_CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;

// Strict identifier and email validation expressions
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const STRICT_EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const VALID_HOSTNAME_RE = /^(?=.{1,253}$)(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;

const ALLOWED_MAILTO_PARAMS = new Set(['subject', 'body']);

export const INPUT_LIMITS = {
  areaMaxChars: 40,
  notesMaxChars: 600,
  customOptionMaxChars: 80,
  slugMaxChars: 80,
  routeMaxChars: 160,
  urlMaxChars: 2048,
} as const;

/**
 * Normalizes plain text inputs by removing dangerous control characters and enforcing max length.
 * Primary XSS defense is React's safe text node escaping (never dangerouslySetInnerHTML).
 * Preserves legitimate multiline line breaks when allowMultiline is true.
 */
export function sanitizeTextInput(
  raw: string,
  maxLength: number,
  options: { allowMultiline?: boolean } = {},
): string {
  if (typeof raw !== 'string') return '';
  const { allowMultiline = false } = options;

  let cleaned = raw;
  if (allowMultiline) {
    cleaned = cleaned.replace(/\r\n?/g, '\n').replace(STRIP_NON_NEWLINE_CONTROL_CHARS_RE, '');
  } else {
    cleaned = cleaned.replace(STRIP_SINGLELINE_CONTROL_CHARS_RE, ' ');
  }

  return cleaned.slice(0, Math.max(0, maxLength));
}

/**
 * Validates mailto: URIs with strict single-recipient, header-injection, and parameter allowlist rules.
 * Preserves legitimate multiline body content (%0A) while rejecting CRLF in recipient/subject and cc/bcc headers.
 */
export function isSafeMailtoUrl(
  rawUrl: string,
  approvedRecipients: readonly string[] = [APPROVED_NOETILUX_CONTACT.email],
): boolean {
  if (typeof rawUrl !== 'string') return false;
  if (rawUrl !== rawUrl.trim()) return false;
  if (rawUrl.length === 0 || rawUrl.length > INPUT_LIMITS.urlMaxChars) return false;
  if (HAS_ANY_CONTROL_CHAR_RE.test(rawUrl)) return false;
  if (!rawUrl.toLowerCase().startsWith('mailto:')) return false;

  const remainder = rawUrl.slice(7);
  const queryIndex = remainder.indexOf('?');
  const rawRecipientPart = queryIndex === -1 ? remainder : remainder.slice(0, queryIndex);
  const rawQueryPart = queryIndex === -1 ? '' : remainder.slice(queryIndex + 1);

  // Reject multiple recipients, commas, semicolons, whitespace, or encoded control chars in recipient
  if (
    !rawRecipientPart ||
    rawRecipientPart.includes(',') ||
    rawRecipientPart.includes(';') ||
    /\s/.test(rawRecipientPart) ||
    HAS_ENCODED_CONTROL_CHAR_RE.test(rawRecipientPart)
  ) {
    return false;
  }

  let decodedRecipient: string;
  try {
    decodedRecipient = decodeURIComponent(rawRecipientPart);
  } catch {
    return false;
  }

  if (
    decodedRecipient !== rawRecipientPart ||
    HAS_ANY_CONTROL_CHAR_RE.test(decodedRecipient) ||
    !STRICT_EMAIL_RE.test(decodedRecipient)
  ) {
    return false;
  }

  const normalizedApproved = approvedRecipients.map((r) => r.toLowerCase());
  if (!normalizedApproved.includes(decodedRecipient.toLowerCase())) {
    return false;
  }

  if (rawQueryPart) {
    // Reject extra '?' or '#' fragments inside mailto query
    if (rawQueryPart.includes('#')) return false;
    const pairs = rawQueryPart.split('&');
    const seenKeys = new Set<string>();

    for (const pair of pairs) {
      if (!pair) return false;
      const eqIdx = pair.indexOf('=');
      if (eqIdx <= 0) return false;
      const rawKey = pair.slice(0, eqIdx);
      const rawVal = pair.slice(eqIdx + 1);

      // Keys must be clean ASCII lowercase parameter names from the strict allowlist (subject, body)
      const lowerKey = rawKey.toLowerCase();
      if (!ALLOWED_MAILTO_PARAMS.has(lowerKey) || seenKeys.has(lowerKey)) {
        return false;
      }
      if (HAS_ENCODED_CONTROL_CHAR_RE.test(rawKey)) return false;
      seenKeys.add(lowerKey);

      let decodedVal: string;
      try {
        decodedVal = decodeURIComponent(rawVal.replace(/\+/g, '%20'));
      } catch {
        return false;
      }

      if (lowerKey === 'subject') {
        // Subject must never contain raw or encoded CRLF or control characters
        if (
          HAS_CRLF_RE.test(decodedVal) ||
          HAS_ANY_CONTROL_CHAR_RE.test(decodedVal) ||
          HAS_ENCODED_CRLF_RE.test(rawVal) ||
          HAS_ENCODED_CONTROL_CHAR_RE.test(rawVal)
        ) {
          return false;
        }
      } else if (lowerKey === 'body') {
        // Body allows legitimate multiline line breaks (\n) while forbidding other control chars or header smuggling
        const normalizedBody = decodedVal.replace(/\r\n/g, '\n');
        if (HAS_NON_NEWLINE_CONTROL_CHAR_RE.test(normalizedBody) || normalizedBody.includes('\r')) {
          return false;
        }
      }
    }
  }

  return true;
}

/**
 * Validates external URLs against strict scheme, control-character, credential, hostname, and backslash checks.
 */
export function isSafeExternalUrl(rawUrl: string): boolean {
  if (typeof rawUrl !== 'string') return false;
  if (rawUrl !== rawUrl.trim()) return false;
  if (!rawUrl || rawUrl.length > INPUT_LIMITS.urlMaxChars) return false;

  // Stateless checks for raw control chars, backslashes, and protocol-relative prefixes
  if (HAS_ANY_CONTROL_CHAR_RE.test(rawUrl)) return false;
  if (rawUrl.includes('\\')) return false;
  if (rawUrl.startsWith('//')) return false;

  const lower = rawUrl.toLowerCase();
  if (lower.startsWith('mailto:')) {
    return isSafeMailtoUrl(rawUrl);
  }

  if (!lower.startsWith('https://')) {
    return false;
  }

  // Reject encoded control chars anywhere in HTTPS URLs
  if (HAS_ENCODED_CONTROL_CHAR_RE.test(rawUrl)) {
    return false;
  }

  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'https:') return false;
  // Reject embedded username/password credentials
  if (parsed.username || parsed.password) return false;
  // Extra guard against '@' in raw authority before path/query
  const authority = rawUrl.slice(8).split(/[/?#]/)[0];
  if (!authority || authority.includes('@')) return false;
  // Validate strict public DNS hostname (blocks malformed hosts, IP literals, localhost)
  if (!VALID_HOSTNAME_RE.test(parsed.hostname)) return false;

  return true;
}

/**
 * Verifies fixed NOETILUX AI business contact links against explicitly approved destinations.
 */
export function isSafeApprovedBusinessContactUrl(rawUrl: string): boolean {
  if (!isSafeExternalUrl(rawUrl)) return false;
  if (rawUrl.toLowerCase().startsWith('mailto:')) {
    return isSafeMailtoUrl(rawUrl, [APPROVED_NOETILUX_CONTACT.email]);
  }
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.origin === APPROVED_NOETILUX_CONTACT.whatsappOrigin &&
      parsed.pathname === `/${APPROVED_NOETILUX_CONTACT.whatsappNumber}`
    );
  } catch {
    return false;
  }
}

/**
 * Strictly validates project/journal slugs.
 * Rejects trailing newlines, whitespace, uppercase, traversal, or control chars without silently normalizing them.
 */
export function isValidSlug(slug: string): boolean {
  if (typeof slug !== 'string') return false;
  if (slug.length === 0 || slug.length > INPUT_LIMITS.slugMaxChars) return false;
  if (HAS_ANY_CONTROL_CHAR_RE.test(slug) || /\s/.test(slug)) return false;
  return SLUG_RE.test(slug);
}

/**
 * Strictly validates and normalizes internal application routes.
 * Rejects malformed paths, whitespace/newlines, encoded traversal/control chars, protocol-relative URLs,
 * and oversized routes without silently coercing invalid identifiers into valid slugs.
 */
export function normalizeRoutePath(rawPath: string): string {
  if (typeof rawPath !== 'string') return '/not-found';
  if (rawPath.length === 0) return '/';
  if (rawPath.length > INPUT_LIMITS.routeMaxChars) return '/not-found';

  // Reject raw control chars, newlines, leading/trailing/embedded whitespace, or encoded control/traversal
  if (
    HAS_ANY_CONTROL_CHAR_RE.test(rawPath) ||
    /\s/.test(rawPath) ||
    HAS_ENCODED_CONTROL_CHAR_RE.test(rawPath) ||
    HAS_ENCODED_TRAVERSAL_RE.test(rawPath)
  ) {
    return '/not-found';
  }

  // Reject protocol-relative strings, explicit schemes, backslashes, traversal, or HTML characters
  if (
    rawPath.startsWith('//') ||
    /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(rawPath) ||
    rawPath.includes('..') ||
    rawPath.includes('\\') ||
    /[<>"'`]/.test(rawPath)
  ) {
    return '/not-found';
  }

  // Strip a single leading '#' when called with hash fragments
  const withoutHash = rawPath.startsWith('#') ? rawPath.slice(1) : rawPath;
  if (withoutHash.startsWith('//') || withoutHash.includes('#') || withoutHash.includes('?')) {
    return '/not-found';
  }

  if (!withoutHash || withoutHash === '/') return '/';
  if (!withoutHash.startsWith('/')) return '/not-found';
  if (withoutHash.includes('//')) return '/not-found';

  // Remove a single optional trailing slash (except root)
  const clean = withoutHash.length > 1 && withoutHash.endsWith('/')
    ? withoutHash.slice(0, -1)
    : withoutHash;

  // Reject any remaining non-route characters
  if (!/^\/[a-z0-9/-]+$/.test(clean)) {
    return '/not-found';
  }

  return clean;
}

export interface ConsultationBriefData {
  projectType: string;
  propertyType: string;
  approximateArea: string;
  designStyle: string;
  requiredSpaces: string[];
  materialPreferences: string[];
  indicativeBudget: string;
  preferredTimeline: string;
  additionalRequirements: string;
}

export interface BriefValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ConsultationBriefData, string>>;
}

export function validateConsultationBrief(data: ConsultationBriefData): BriefValidationResult {
  const errors: Partial<Record<keyof ConsultationBriefData, string>> = {};

  if (!data.projectType.trim() || data.projectType.length > INPUT_LIMITS.customOptionMaxChars) {
    errors.projectType = 'Select a valid conceptual project type.';
  }
  if (!data.propertyType.trim() || data.propertyType.length > INPUT_LIMITS.customOptionMaxChars) {
    errors.propertyType = 'Select a valid property typology.';
  }
  if (data.approximateArea.length > INPUT_LIMITS.areaMaxChars) {
    errors.approximateArea = `Keep area description within ${INPUT_LIMITS.areaMaxChars} characters.`;
  } else {
    const cleanArea = sanitizeTextInput(data.approximateArea, INPUT_LIMITS.areaMaxChars).trim();
    if (!cleanArea) {
      errors.approximateArea = 'Enter an illustrative approximate area (e.g., 3,200 sq ft or 300 sq m).';
    } else if (!/^[0-9,.\-\s]+(?:sq\.?\s*ft|sq\.?\s*m|m2|ft2|sqm|sqft)?$/i.test(cleanArea)) {
      errors.approximateArea = 'Use numeric values and optional units such as sq ft or sq m.';
    }
  }
  if (!data.designStyle.trim() || data.designStyle.length > INPUT_LIMITS.customOptionMaxChars) {
    errors.designStyle = 'Select a preferred architectural direction.';
  }
  if (data.requiredSpaces.length === 0) {
    errors.requiredSpaces = 'Select at least one required spatial zone.';
  }
  if (data.materialPreferences.length === 0) {
    errors.materialPreferences = 'Select at least one material preference.';
  }
  if (!data.indicativeBudget.trim() || data.indicativeBudget.length > INPUT_LIMITS.customOptionMaxChars) {
    errors.indicativeBudget = 'Select an indicative budget range.';
  }
  if (!data.preferredTimeline.trim() || data.preferredTimeline.length > INPUT_LIMITS.customOptionMaxChars) {
    errors.preferredTimeline = 'Select a conceptual target timeline.';
  }
  if (data.additionalRequirements.length > INPUT_LIMITS.notesMaxChars) {
    errors.additionalRequirements = `Keep notes within ${INPUT_LIMITS.notesMaxChars} characters.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Formats a clean, plain-text consultation brief suitable for clipboard copy or local .txt export.
 * Preserves legitimate multiline notes safely while stripping non-newline control characters.
 */
export function formatConsultationBriefText(data: ConsultationBriefData): string {
  const cleanArea = sanitizeTextInput(data.approximateArea, INPUT_LIMITS.areaMaxChars).trim();
  const cleanNotes = sanitizeTextInput(data.additionalRequirements, INPUT_LIMITS.notesMaxChars, {
    allowMultiline: true,
  }).trim();

  const indentedNotes = cleanNotes
    ? cleanNotes
        .split('\n')
        .map((line) => `  ${line}`)
        .join('\n')
    : '  None specified.';

  return [
    'FORMA ATELIER — CONCEPTUAL ARCHITECTURE & INTERIOR BRIEF',
    '====================================================================',
    'DISCLOSURE: Original Concept Demonstration — Not a Client Commission.',
    'Designed and developed by NOETILUX AI (Project FL-D01).',
    'Generated locally in browser memory. No data was transmitted or stored.',
    '====================================================================',
    '',
    `Project Type:           ${sanitizeTextInput(data.projectType, INPUT_LIMITS.customOptionMaxChars)}`,
    `Property Typology:      ${sanitizeTextInput(data.propertyType, INPUT_LIMITS.customOptionMaxChars)}`,
    `Approximate Area:       ${cleanArea}`,
    `Preferred Direction:    ${sanitizeTextInput(data.designStyle, INPUT_LIMITS.customOptionMaxChars)}`,
    `Indicative Budget:      ${sanitizeTextInput(data.indicativeBudget, INPUT_LIMITS.customOptionMaxChars)}`,
    `Preferred Timeline:     ${sanitizeTextInput(data.preferredTimeline, INPUT_LIMITS.customOptionMaxChars)}`,
    '',
    'Required Spatial Zones:',
    ...data.requiredSpaces.map((space) => `  - ${sanitizeTextInput(space, 60)}`),
    '',
    'Selected Material Palette:',
    ...data.materialPreferences.map((mat) => `  - ${sanitizeTextInput(mat, 60)}`),
    '',
    'Additional Spatial Notes:',
    indentedNotes,
    '',
    '--------------------------------------------------------------------',
    'Note: This structured brief is a local demonstration artifact only.',
    'Forma Atelier is a fictional studio and does not accept architectural commissions.',
  ].join('\n');
}
