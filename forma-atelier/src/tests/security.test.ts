import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  formatConsultationBriefText,
  INPUT_LIMITS,
  isSafeApprovedBusinessContactUrl,
  isSafeExternalUrl,
  isSafeMailtoUrl,
  isValidSlug,
  normalizeRoutePath,
  sanitizeTextInput,
  validateConsultationBrief,
} from '../lib/security';
import { resolveRoute } from '../lib/router';
import { APPROVED_NOETILUX_CONTACT, BRAND } from '../config/brand';

function collectFiles(dir: string, exts: string[], skipDirs: string[] = []): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (skipDirs.includes(entry.name)) continue;
      files.push(...collectFiles(full, exts, skipDirs));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      files.push(full);
    }
  }
  return files;
}

describe('FL-D01-HF01 Mandatory 20-Point Security Test Suite (Unit & Static)', () => {
  it('01. Script injection payloads are safely contained without raw HTML sinks', () => {
    const payload = '<script>alert("xss")</script>\u0007Courtyard light study';
    const cleaned = sanitizeTextInput(payload, 200);
    expect(cleaned).not.toContain('\u0007');
    expect(cleaned.length).toBeLessThanOrEqual(200);
    // Primary XSS defense: verify zero dangerous raw HTML sinks anywhere in src/
    const srcFiles = collectFiles(path.resolve(process.cwd(), 'src'), ['.ts', '.tsx'], ['tests', 'media', 'assets']);
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toMatch(/dangerouslySetInnerHTML\s*[:=]/);
      expect(content).not.toMatch(/\.innerHTML\s*=/);
      expect(content).not.toMatch(/\bdocument\.write\s*\(/);
    }
  });

  it('02. HTML injection payloads render via safe React text escaping and plain-text export', () => {
    const payload = '<img src=x onerror=alert(1)><b>Travertine</b>';
    const output = formatConsultationBriefText({
      projectType: 'New Residential Architecture',
      propertyType: 'Private Residence / Villa',
      approximateArea: '4,200 sq ft',
      designStyle: 'Warm Architectural Minimalism',
      requiredSpaces: ['Living Salon'],
      materialPreferences: ['Travertine'],
      indicativeBudget: 'Tier B',
      preferredTimeline: '3-6 Months',
      additionalRequirements: payload,
    });
    expect(output).toContain('Original Concept Demonstration — Not a Client Commission.');
    expect(output).toContain(payload);
  });

  it('03. Malicious URL protocols are strictly rejected', () => {
    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalUrl('JAVASCRIPT:void(0)')).toBe(false);
    expect(isSafeExternalUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeExternalUrl('vbscript:msgbox(1)')).toBe(false);
    expect(isSafeExternalUrl('file:///etc/passwd')).toBe(false);
    expect(isSafeExternalUrl('ftp://example.com/file')).toBe(false);
    expect(isSafeExternalUrl('http://wa.me/919067111988')).toBe(false);
    expect(isSafeExternalUrl('https://localhost/admin')).toBe(false);
    expect(isSafeExternalUrl('https://127.0.0.1/test')).toBe(false);
    expect(isSafeExternalUrl(BRAND.noetiluxInquiry.whatsappHref)).toBe(true);
    expect(isSafeExternalUrl(BRAND.noetiluxInquiry.emailHref)).toBe(true);
  });

  it('04. Protocol-relative URLs and backslash-normalized URLs are rejected', () => {
    expect(isSafeExternalUrl('//evil.example.com/phish')).toBe(false);
    expect(isSafeExternalUrl('\\\\evil.example.com\\share')).toBe(false);
    expect(isSafeExternalUrl('https://wa.me\\@evil.example.com')).toBe(false);
    expect(normalizeRoutePath('//evil.example.com/phish')).toBe('/not-found');
    expect(normalizeRoutePath('/projects\\the-courtyard-residence')).toBe('/not-found');
  });

  it('05. Embedded URL credentials are rejected', () => {
    expect(isSafeExternalUrl('https://user:pass@wa.me/919067111988')).toBe(false);
    expect(isSafeExternalUrl('https://wa.me@evil.example.com/919067111988')).toBe(false);
    expect(isSafeExternalUrl('https://admin@example.com/')).toBe(false);
    expect(isSafeApprovedBusinessContactUrl('https://user@wa.me/919067111988')).toBe(false);
  });

  it('06. Repeated control-character validation calls are stateless (no RegExp lastIndex drift)', () => {
    const malicious = 'https://wa.me/919067111988\u0000?text=hi';
    for (let i = 0; i < 10; i += 1) {
      expect(isSafeExternalUrl(malicious)).toBe(false);
      expect(isValidSlug('the-courtyard-residence\u0007')).toBe(false);
      expect(normalizeRoutePath('/projects\u0000/test')).toBe('/not-found');
    }
  });

  it('07. Raw and percent-encoded control characters are rejected in URLs and routes', () => {
    expect(isSafeExternalUrl('https://wa.me/919067111988?text=hi%0d%0aevil')).toBe(false);
    expect(isSafeExternalUrl('https://wa.me/919067111988?text=null%00byte')).toBe(false);
    expect(isSafeExternalUrl('https://wa.me/919067111988?text=del%7fchar')).toBe(false);
    expect(isSafeExternalUrl('https://wa.me/919067111988\r\n')).toBe(false);
    expect(normalizeRoutePath('/projects/the-courtyard-residence%0a')).toBe('/not-found');
    expect(normalizeRoutePath('/projects/the-courtyard-residence%00')).toBe('/not-found');
  });

  it('08. Email recipient injection and unauthorized recipients are rejected', () => {
    expect(isSafeMailtoUrl('mailto:noetiluxai@gmail.com,attacker@evil.com')).toBe(false);
    expect(isSafeMailtoUrl('mailto:noetiluxai@gmail.com;attacker@evil.com')).toBe(false);
    expect(isSafeMailtoUrl('mailto:contact@noetilux.ai')).toBe(false);
    expect(isSafeMailtoUrl('mailto:attacker@evil.com')).toBe(false);
    expect(isSafeMailtoUrl('mailto:noetiluxai@gmail.com%2Cattacker@evil.com')).toBe(false);
    expect(isSafeMailtoUrl('mailto:noetiluxai@gmail.com')).toBe(true);
  });

  it('09. Email header injection (cc/bcc/CRLF) is rejected while legitimate multiline body is preserved', () => {
    expect(isSafeMailtoUrl('mailto:noetiluxai@gmail.com?cc=evil@example.com')).toBe(false);
    expect(isSafeMailtoUrl('mailto:noetiluxai@gmail.com?bcc=evil@example.com')).toBe(false);
    expect(isSafeMailtoUrl('mailto:noetiluxai@gmail.com?to=evil@example.com')).toBe(false);
    expect(isSafeMailtoUrl('mailto:noetiluxai@gmail.com?reply-to=evil@example.com')).toBe(false);
    expect(
      isSafeMailtoUrl('mailto:noetiluxai@gmail.com?subject=Hi%0d%0aBcc:evil@example.com'),
    ).toBe(false);
    expect(
      isSafeMailtoUrl('mailto:noetiluxai@gmail.com?subject=FL-D01&body=Line%201%0A%0ALine%202'),
    ).toBe(true);
    expect(isSafeApprovedBusinessContactUrl(BRAND.noetiluxInquiry.emailHref)).toBe(true);
  });

  it('10. Oversized inquiry inputs are truncated on sanitize and rejected by validation', () => {
    const oversized = 'A'.repeat(10000);
    expect(sanitizeTextInput(oversized, INPUT_LIMITS.notesMaxChars).length).toBe(
      INPUT_LIMITS.notesMaxChars,
    );
    expect(isSafeExternalUrl(`https://wa.me/919067111988?text=${'a'.repeat(3000)}`)).toBe(false);

    const validation = validateConsultationBrief({
      projectType: 'New Residential Architecture',
      propertyType: 'Private Residence / Villa',
      approximateArea: '4,000 sq ft',
      designStyle: 'Warm Architectural Minimalism',
      requiredSpaces: ['Living Salon'],
      materialPreferences: ['Travertine'],
      indicativeBudget: 'Tier A',
      preferredTimeline: '3-6 Months',
      additionalRequirements: 'B'.repeat(INPUT_LIMITS.notesMaxChars + 50),
    });
    expect(validation.valid).toBe(false);
    expect(validation.errors.additionalRequirements).toBeDefined();
  });

  it('11. Invalid project identifiers are rejected without silent normalization', () => {
    expect(isValidSlug('../etc/passwd')).toBe(false);
    expect(isValidSlug('<script>alert(1)</script>')).toBe(false);
    expect(isValidSlug('THE-COURTYARD-RESIDENCE')).toBe(false);
    expect(resolveRoute('/projects/non-existent-slug').page).toBe('not-found');
    expect(resolveRoute('/projects/THE-COURTYARD-RESIDENCE').page).toBe('not-found');
    expect(resolveRoute('/projects/the-courtyard-residence/extra').page).toBe('not-found');
    expect(resolveRoute('/projects/../../secret').page).toBe('not-found');
    expect(resolveRoute('/projects/the-courtyard-residence')).toEqual({
      page: 'project-detail',
      slug: 'the-courtyard-residence',
    });
  });

  it('12. Trailing newline and whitespace slug bypasses are strictly rejected', () => {
    expect(isValidSlug('the-courtyard-residence\n')).toBe(false);
    expect(isValidSlug('the-courtyard-residence\r\n')).toBe(false);
    expect(isValidSlug(' the-courtyard-residence')).toBe(false);
    expect(isValidSlug('the-courtyard-residence ')).toBe(false);
    expect(resolveRoute('/projects/the-courtyard-residence\n').page).toBe('not-found');
    expect(resolveRoute('/projects/the-courtyard-residence ').page).toBe('not-found');
  });

  it('13. Invalid routes resolve cleanly to not-found without throwing', () => {
    expect(resolveRoute('/admin').page).toBe('not-found');
    expect(resolveRoute('/api/internal').page).toBe('not-found');
    expect(resolveRoute('javascript:alert(1)').page).toBe('not-found');
    expect(resolveRoute('#/projects?foo=bar').page).toBe('not-found');
    expect(resolveRoute(`/${'a'.repeat(500)}`).page).toBe('not-found');
  });

  it('14. Zero unexpected network requests (fetch/XHR/sendBeacon/external fonts) in source & HTML', () => {
    const srcFiles = collectFiles(path.resolve(process.cwd(), 'src'), ['.ts', '.tsx'], ['tests', 'media', 'assets']);
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toMatch(/\bfetch\s*\(/);
      expect(content).not.toMatch(/\bXMLHttpRequest\b/);
      expect(content).not.toMatch(/\bsendBeacon\s*\(/);
    }
    const indexHtml = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
    expect(indexHtml).not.toContain('fonts.googleapis.com');
    expect(indexHtml).not.toContain('fonts.gstatic.com');
  });

  it('15. Zero personal information persistence (localStorage/sessionStorage/cookies/IndexedDB) in source', () => {
    const srcFiles = collectFiles(path.resolve(process.cwd(), 'src'), ['.ts', '.tsx'], ['tests', 'media', 'assets']);
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toMatch(/\blocalStorage\s*\./);
      expect(content).not.toMatch(/\bsessionStorage\s*\./);
      expect(content).not.toMatch(/\bdocument\.cookie\s*=/);
      expect(content).not.toMatch(/\bindexedDB\b/);
    }
  });

  it('16. Zero frontend secret exposure or obsolete placeholder contacts in source & .env.example', () => {
    const srcFiles = collectFiles(path.resolve(process.cwd(), 'src'), ['.ts', '.tsx'], ['tests', 'media', 'assets']);
    for (const file of srcFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toMatch(/AIza[0-9A-Za-z\-_]{35}/);
      expect(content).not.toMatch(/sk-[0-9A-Za-z]{20,}/);
      expect(content).not.toContain('contact@noetilux.ai');
      expect(content).not.toContain('919999999999');
      expect(content).not.toContain('GEMINI_API_KEY');
    }
    const envExample = fs.readFileSync(path.resolve(process.cwd(), '.env.example'), 'utf8');
    expect(envExample).not.toContain('GEMINI_API_KEY');
  });

  it('17. Production bundle contains zero secrets, placeholder contacts, or external font URLs', () => {
    const distDir = path.resolve(process.cwd(), 'dist');
    const distFiles = collectFiles(distDir, ['.js', '.html', '.css']);
    expect(distFiles.length).toBeGreaterThan(0);
    for (const file of distFiles) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toMatch(/AIza[0-9A-Za-z\-_]{35}/);
      expect(content).not.toMatch(/sk-[0-9A-Za-z]{20,}/);
      expect(content).not.toContain('contact@noetilux.ai');
      expect(content).not.toContain('919999999999');
      expect(content).not.toContain('fonts.googleapis.com');
    }
  });

  it('18. External link isolation and approved official NOETILUX AI destinations verified', () => {
    expect(BRAND.noetiluxInquiry.email).toBe('noetiluxai@gmail.com');
    expect(BRAND.noetiluxInquiry.whatsappNumber).toBe('919067111988');
    expect(BRAND.noetiluxInquiry.whatsappBaseUrl).toBe('https://wa.me/919067111988');
    expect(BRAND.noetiluxInquiry.whatsappConfigured).toBe(true);
    expect(isSafeApprovedBusinessContactUrl(BRAND.noetiluxInquiry.emailHref)).toBe(true);
    expect(isSafeApprovedBusinessContactUrl(BRAND.noetiluxInquiry.whatsappHref)).toBe(true);
    expect(
      isSafeApprovedBusinessContactUrl('https://wa.me/919999999999?text=Unauthorized'),
    ).toBe(false);
    expect(APPROVED_NOETILUX_CONTACT.emailSubject).toContain('FL-D01 Forma Atelier');

    const contactFile = fs.readFileSync(
      path.resolve(process.cwd(), 'src/pages/ContactBriefPage.tsx'),
      'utf8',
    );
    expect(contactFile).toContain('rel="noopener noreferrer"');
    expect(contactFile).toContain('isSafeApprovedBusinessContactUrl');
  });

  it('19. Production dist/ contains zero accidental private, backup, or raw original files', () => {
    const distDir = path.resolve(process.cwd(), 'dist');
    expect(fs.existsSync(distDir)).toBe(true);
    const allDistFiles: string[] = [];
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else allDistFiles.push(path.relative(distDir, full));
      }
    };
    walk(distDir);

    for (const rel of allDistFiles) {
      expect(rel).not.toMatch(/\.env/i);
      expect(rel).not.toMatch(/\.pem$|\.key$/i);
      expect(rel).not.toMatch(/backups|originals/i);
      expect(rel).not.toMatch(/\.jpg$/i);
    }
  });

  it('20. Dependency hygiene & Bun lockfile integrity verified', () => {
    const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'package.json'), 'utf8'));
    const allDeps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };
    expect(allDeps['@google/genai']).toBeUndefined();
    expect(allDeps.express).toBeUndefined();
    expect(allDeps.dotenv).toBeUndefined();
    expect(allDeps['@types/express']).toBeUndefined();
    expect(allDeps.autoprefixer).toBeUndefined();
    expect(fs.existsSync(path.resolve(process.cwd(), 'bun.lock'))).toBe(true);
  });
});
