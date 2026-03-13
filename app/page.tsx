'use client';

import { useState, useCallback } from 'react';

const categories = [
  {
    id: 'encoding',
    name: 'Encoding',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="4 17 10 11 4 5"></polyline>
        <line x1="12" y1="19" x2="20" y2="19"></line>
      </svg>
    ),
    tools: [
      { id: 'hex', name: 'Hex' },
      { id: 'base64', name: 'Base64' },
      { id: 'base32', name: 'Base32' },
      { id: 'url', name: 'URL' },
      { id: 'html', name: 'HTML' },
      { id: 'ascii', name: 'ASCII' },
      { id: 'binary', name: 'Binary' },
      { id: 'octal', name: 'Octal' },
      { id: 'unicode', name: 'Unicode' },
      { id: 'rot13', name: 'ROT13' },
      { id: 'morse', name: 'Morse Code' },
    ],
  },
  {
    id: 'crypto',
    name: 'Cryptography',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
      </svg>
    ),
    tools: [
      { id: 'jwt', name: 'JWT Decoder' },
      { id: 'hash', name: 'Hash Generator' },
      { id: 'hashid', name: 'Hash Identifier' },
      { id: 'caesar', name: 'Caesar Cipher' },
    ],
  },
  {
    id: 'convert',
    name: 'Converters',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="17 1 21 5 17 9"></polyline>
        <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
        <polyline points="7 23 3 19 7 15"></polyline>
        <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
      </svg>
    ),
    tools: [
      { id: 'baseconv', name: 'Base Converter' },
      { id: 'timestamp', name: 'Timestamp' },
      { id: 'ip', name: 'IP Converter' },
      { id: 'hexdump', name: 'Hex Dump' },
    ],
  },
  {
    id: 'analyze',
    name: 'Analysis',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    ),
    tools: [
      { id: 'string', name: 'String Analysis' },
      { id: 'uuid', name: 'UUID Generator' },
      { id: 'grep', name: 'Regex Tester' },
      { id: 'diff', name: 'Diff Checker' },
    ],
  },
  {
    id: 'network',
    name: 'Network',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
        <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
        <line x1="6" y1="6" x2="6.01" y2="6"></line>
        <line x1="6" y1="18" x2="6.01" y2="18"></line>
      </svg>
    ),
    tools: [
      { id: 'http', name: 'HTTP Parser' },
      { id: 'ports', name: 'Common Ports' },
    ],
  },
];

const BASE32_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function encodeHex(str: string): string {
  return Array.from(str).map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
}

function decodeHex(str: string): string {
  const hex = str.replace(/\s/g, '');
  if (!/^[0-9a-fA-F]*$/.test(hex) || hex.length % 2 !== 0) {
    throw new Error('Invalid hex string');
  }
  let result = '';
  for (let i = 0; i < hex.length; i += 2) {
    result += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
  }
  return result;
}

function encodeBase64(str: string): string {
  try {
    return btoa(unescape(encodeURIComponent(str)));
  } catch {
    throw new Error('Invalid input for base64 encoding');
  }
}

function decodeBase64(str: string): string {
  try {
    return decodeURIComponent(escape(atob(str.trim())));
  } catch {
    throw new Error('Invalid base64 string');
  }
}

function encodeBase32(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let result = '';
  let buffer = 0;
  let bitsLeft = 0;
  
  for (const byte of bytes) {
    buffer = (buffer << 8) | byte;
    bitsLeft += 8;
    while (bitsLeft >= 5) {
      bitsLeft -= 5;
      result += BASE32_CHARS[(buffer >> bitsLeft) & 0x1F];
    }
  }
  
  if (bitsLeft > 0) {
    result += BASE32_CHARS[(buffer << (5 - bitsLeft)) & 0x1F];
  }
  
  return result;
}

function decodeBase32(str: string): string {
  const clean = str.toUpperCase().replace(/[^A-Z2-7]/g, '');
  if (!/^[A-Z2-7]*$/.test(clean)) {
    throw new Error('Invalid base32 string');
  }
  
  let result = '';
  let buffer = 0;
  let bitsLeft = 0;
  
  for (const char of clean) {
    const value = BASE32_CHARS.indexOf(char);
    if (value === -1) continue;
    buffer = (buffer << 5) | value;
    bitsLeft += 5;
    while (bitsLeft >= 8) {
      bitsLeft -= 8;
      result += String.fromCharCode((buffer >> bitsLeft) & 0xFF);
    }
  }
  
  return result;
}

function encodeURL(str: string): string {
  return encodeURIComponent(str);
}

function decodeURL(str: string): string {
  try {
    return decodeURIComponent(str);
  } catch {
    throw new Error('Invalid URL encoded string');
  }
}

function encodeHTML(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

function decodeHTML(str: string): string {
  const textarea = typeof document !== 'undefined' ? document.createElement('textarea') : null;
  if (!textarea) return str;
  textarea.innerHTML = str;
  return textarea.value;
}

function encodeASCII(str: string): string {
  return Array.from(str).map(c => c.charCodeAt(0)).join(' ');
}

function decodeASCII(str: string): string {
  const nums = str.split(/[\s,]+/).filter(n => n);
  return nums.map(n => {
    const num = parseInt(n, 10);
    if (isNaN(num) || num < 0 || num > 127) throw new Error('Invalid ASCII code: ' + n);
    return String.fromCharCode(num);
  }).join('');
}

function encodeBinary(str: string): string {
  return Array.from(str).map(c => c.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
}

function decodeBinary(str: string): string {
  const bins = str.split(/[\s,]+/).filter(b => b);
  return bins.map(b => {
    if (!/^[01]+$/.test(b)) throw new Error('Invalid binary: ' + b);
    return String.fromCharCode(parseInt(b, 2));
  }).join('');
}

function encodeOctal(str: string): string {
  return Array.from(str).map(c => c.charCodeAt(0).toString(8).padStart(3, '0')).join(' ');
}

function decodeOctal(str: string): string {
  const octs = str.split(/[\s,]+/).filter(o => o);
  return octs.map(o => {
    if (!/^[0-7]+$/.test(o)) throw new Error('Invalid octal: ' + o);
    return String.fromCharCode(parseInt(o, 8));
  }).join('');
}

function encodeUnicode(str: string): string {
  return Array.from(str).map(c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')).join('');
}

function decodeUnicode(str: string): string {
  return str.replace(/\\u([0-9a-fA-F]{4})/g, (_, code) => String.fromCharCode(parseInt(code, 16)));
}

function rot13(str: string): string {
  return str.replace(/[a-zA-Z]/g, c => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });
}

const morseCode: Record<string, string> = {
  'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
  'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
  'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
  'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
  'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
  '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.', ' ': '/'
};

const morseReverse: Record<string, string> = Object.fromEntries(
  Object.entries(morseCode).map(([k, v]) => [v, k])
);

function encodeMorse(str: string): string {
  return str.toUpperCase().split('').map(c => morseCode[c] || '?').join(' ');
}

function decodeMorse(str: string): string {
  return str.split(/[\s\/]+/).filter(s => s).map(s => morseReverse[s] || '?').join('');
}

async function hashString(str: string, algo: string): Promise<string> {
  if (typeof crypto === 'undefined' || !crypto.subtle) {
    throw new Error('Hash generation requires a secure context (HTTPS or localhost)');
  }
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest(algo, data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

const hashPatterns: Record<string, { regex: RegExp; name: string }[]> = {
  MD5: [{ regex: /^[a-f0-9]{32}$/i, name: 'MD5' }],
  SHA1: [{ regex: /^[a-f0-9]{40}$/i, name: 'SHA1' }],
  SHA256: [{ regex: /^[a-f0-9]{64}$/i, name: 'SHA256' }],
  SHA512: [{ regex: /^[a-f0-9]{128}$/i, name: 'SHA512' }],
  Bcrypt: [{ regex: /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/, name: 'Bcrypt' }],
  NTLM: [{ regex: /^[a-f0-9]{32}$/i, name: 'NTLM' }],
  MySQL: [{ regex: /^[a-f0-9]{16}$/i, name: 'MySQL' }],
  MD4: [{ regex: /^[a-f0-9]{32}$/i, name: 'MD4' }],
  SHA384: [{ regex: /^[a-f0-9]{96}$/i, name: 'SHA384' }],
};

function identifyHash(hash: string): string[] {
  const results: string[] = [];
  const clean = hash.trim();
  
  for (const [algo, patterns] of Object.entries(hashPatterns)) {
    for (const { regex, name } of patterns) {
      if (regex.test(clean)) {
        results.push(name);
      }
    }
  }
  
  if (clean.length === 32 && !results.length) results.push('Possible MD5, MD4, NTLM');
  if (clean.length === 40 && !results.includes('SHA1')) results.push('Possible SHA1');
  
  return results.length ? results : ['Unknown hash type'];
}

function caesarCipher(str: string, shift: number = 13): string {
  return str.replace(/[a-zA-Z]/g, c => {
    const base = c <= 'Z' ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + shift) % 26) + base);
  });
}

function analyzeString(str: string) {
  return {
    length: str.length,
    bytes: new TextEncoder().encode(str).length,
    lines: str.split('\n').length,
    words: str.split(/\s+/).filter(w => w).length,
    chars: str.split('').length,
    unique: new Set(str).size,
    printable: str.split('').filter(c => /[\x20-\x7E]/.test(c)).length,
    nulls: (str.match(/\x00/g) || []).length,
  };
}

function parseJWT(token: string) {
  const parts = token.trim().split('.');
  if (parts.length !== 3) throw new Error('Invalid JWT format');
  
  const decode = (part: string, name: string) => {
    try {
      const decoded = atob(part.replace(/-/g, '+').replace(/_/g, '/'));
      return JSON.stringify(JSON.parse(decoded), null, 2);
    } catch {
      throw new Error(`Invalid ${name} payload`);
    }
  };
  
  return {
    header: decode(parts[0], 'header'),
    payload: decode(parts[1], 'payload'),
    signature: parts[2],
  };
}

function parseHTTP(raw: string) {
  const lines = raw.split('\n');
  const result: Record<string, string> = {};
  let mode: 'request' | 'header' | 'body' = 'request';
  let body = '';
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      mode = 'body';
      continue;
    }
    
    if (mode === 'request') {
      result['Request Line'] = line;
      mode = 'header';
    } else if (mode === 'header') {
      if (line.includes(':')) {
        const [key, ...vals] = line.split(':');
        result[key.trim()] = vals.join(':').trim();
      } else if (line.startsWith('{') || line.startsWith('[')) {
        body = lines.slice(i).join('\n');
        break;
      }
    }
  }
  
  if (body) result['Body'] = body;
  return result;
}

const commonPorts: Record<number, string> = {
  20: 'FTP Data', 21: 'FTP Control', 22: 'SSH', 23: 'Telnet',
  25: 'SMTP', 53: 'DNS', 80: 'HTTP', 110: 'POP3', 143: 'IMAP',
  443: 'HTTPS', 445: 'SMB', 993: 'IMAPS', 995: 'POP3S',
  3306: 'MySQL', 3389: 'RDP', 5432: 'PostgreSQL', 5900: 'VNC',
  6379: 'Redis', 8080: 'HTTP Alt', 8443: 'HTTPS Alt',
  27017: 'MongoDB', 5000: 'Flask', 3000: 'Node.js',
};

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('encoding');
  const [activeTool, setActiveTool] = useState('hex');
  const [input, setInput] = useState('');
  const [input2, setInput2] = useState('');
  const [output, setOutput] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [hashAlgo, setHashAlgo] = useState('SHA-256');
  const [caesarShift, setCaesarShift] = useState(13);
  
  const activeCategoryData = categories.find(c => c.id === activeCategory);
  
  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2000);
  };
  
  const copyToClipboard = useCallback(() => {
    if (output) {
      navigator.clipboard.writeText(output);
      showToast('Copied to clipboard', 'success');
    }
  }, [output]);
  
  const clearAll = useCallback(() => {
    setInput('');
    setInput2('');
    setOutput('');
  }, []);
  
  const process = useCallback((action: string) => {
    try {
      let result = '';
      
      switch (activeTool) {
        case 'hex':
          result = action === 'encode' ? encodeHex(input) : decodeHex(input);
          break;
        case 'base64':
          result = action === 'encode' ? encodeBase64(input) : decodeBase64(input);
          break;
        case 'base32':
          result = action === 'encode' ? encodeBase32(input) : decodeBase32(input);
          break;
        case 'url':
          result = action === 'encode' ? encodeURL(input) : decodeURL(input);
          break;
        case 'html':
          result = action === 'encode' ? encodeHTML(input) : decodeHTML(input);
          break;
        case 'ascii':
          result = action === 'encode' ? encodeASCII(input) : decodeASCII(input);
          break;
        case 'binary':
          result = action === 'encode' ? encodeBinary(input) : decodeBinary(input);
          break;
        case 'octal':
          result = action === 'encode' ? encodeOctal(input) : decodeOctal(input);
          break;
        case 'unicode':
          result = action === 'encode' ? encodeUnicode(input) : decodeUnicode(input);
          break;
        case 'rot13':
          result = rot13(input);
          break;
        case 'morse':
          result = action === 'encode' ? encodeMorse(input) : decodeMorse(input);
          break;
        case 'hash':
          hashString(input, hashAlgo).then(h => setOutput(h)).catch(e => showToast(e.message, 'error'));
          return;
        case 'hashid':
          result = identifyHash(input).join('\n');
          break;
        case 'jwt':
          result = JSON.stringify(parseJWT(input), null, 2);
          break;
        case 'caesar':
          result = action === 'decode' ? caesarCipher(input, 26 - caesarShift) : caesarCipher(input, caesarShift);
          break;
        case 'baseconv':
          const num = parseInt(input, 10);
          if (isNaN(num)) throw new Error('Invalid number');
          result = `Decimal: ${num}\nHex: ${num.toString(16).toUpperCase()}\nBinary: ${num.toString(2)}\nOctal: ${num.toString(8)}`;
          break;
        case 'timestamp':
          const ts = parseInt(input, 10);
          if (isNaN(ts)) throw new Error('Invalid timestamp');
          const date = new Date(ts * (input.length === 10 ? 1000 : 1));
          result = `Unix (s): ${Math.floor(date.getTime() / 1000)}\nUnix (ms): ${date.getTime()}\nUTC: ${date.toUTCString()}\nLocal: ${date.toLocaleString()}`;
          break;
        case 'ip':
          if (/^\d+$/.test(input)) {
            const ipnum = parseInt(input, 10);
            if (ipnum < 0 || ipnum > 0xFFFFFFFF) throw new Error('Invalid IP number');
            result = [
              (ipnum >>> 24) & 255,
              (ipnum >>> 16) & 255,
              (ipnum >>> 8) & 255,
              ipnum & 255
            ].join('.');
          } else {
            const parts = input.split('.').map(p => parseInt(p, 10));
            if (parts.length !== 4 || parts.some(p => isNaN(p) || p < 0 || p > 255)) {
              throw new Error('Invalid IP address');
            }
            result = String(parts[0] * 16777216 + parts[1] * 65536 + parts[2] * 256 + parts[3]);
          }
          break;
        case 'hexdump':
          const bytes = new Uint8Array(input.split('').map(c => c.charCodeAt(0)));
          let hex = '';
          for (let i = 0; i < bytes.length; i += 16) {
            const chunk = bytes.slice(i, i + 16);
            const offset = i.toString(16).padStart(8, '0');
            const hexPart = Array.from(chunk).map(b => b.toString(16).padStart(2, '0')).join(' ');
            const asciiPart = Array.from(chunk).map(b => b >= 32 && b <= 126 ? String.fromCharCode(b) : '.').join('');
            hex += `${offset}  ${hexPart.padEnd(48, ' ')}  ${asciiPart}\n`;
          }
          result = hex;
          break;
        case 'string':
          result = JSON.stringify(analyzeString(input), null, 2);
          break;
        case 'uuid':
          result = crypto.randomUUID();
          break;
        case 'grep':
          try {
            const regex = new RegExp(input, 'gm');
            const testStr = input2 || 'Test string for regex matching';
            const matches = testStr.match(regex);
            if (!matches) {
              result = 'No matches found';
            } else {
              result = `Matches (${matches.length}):\n` + matches.map((m, i) => `[${i}] "${m}"`).join('\n');
            }
          } catch (e) {
            throw new Error('Invalid regex: ' + (e as Error).message);
          }
          break;
        case 'diff':
          const [a, b] = input.split('\n---\n');
          if (!a || !b) throw new Error('Use format:\nstring1\n---\nstring2');
          const diff: string[] = [];
          const lines1 = a.split('\n');
          const lines2 = b.split('\n');
          lines1.forEach((l, i) => {
            if (l !== lines2[i]) {
              diff.push(`- ${l}`);
              diff.push(`+ ${lines2[i] || ''}`);
            } else {
              diff.push(`  ${l}`);
            }
          });
          result = diff.join('\n');
          break;
        case 'http':
          result = JSON.stringify(parseHTTP(input), null, 2);
          break;
        case 'ports':
          result = Object.entries(commonPorts).map(([port, name]) => `${port}: ${name}`).join('\n');
          break;
        default:
          result = 'Select a tool';
      }
      
      setOutput(result);
    } catch (e) {
      showToast(e instanceof Error ? e.message : 'Error', 'error');
    }
  }, [activeTool, input, input2, hashAlgo, caesarShift]);
  
  const isEncode = ['hex', 'base64', 'base32', 'url', 'html', 'ascii', 'binary', 'octal', 'unicode', 'rot13', 'morse'].includes(activeTool);
  const showHashOptions = activeTool === 'hash';
  const showCaesarOptions = activeTool === 'caesar';
  const showInfo = activeTool === 'ports' || activeTool === 'uuid';
  const showGrepInput = activeTool === 'grep';
  const showHttpInfo = activeTool === 'http';
  const isJwt = activeTool === 'jwt';
  const isStringAnalysis = activeTool === 'string';
  
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <h1>CTF UTILS</h1>
          <span>Hacker&apos;s Toolkit</span>
        </div>
        
        {categories.map(cat => (
          <div key={cat.id} className="nav-section">
            <div className="nav-section-title">{cat.name}</div>
            {cat.tools.map(tool => (
              <div
                key={tool.id}
                className={`nav-item ${activeCategory === cat.id && activeTool === tool.id ? 'active' : ''}`}
                onClick={() => { setActiveCategory(cat.id); setActiveTool(tool.id); setInput(''); setInput2(''); setOutput(''); }}
              >
                {cat.icon}
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        ))}
      </aside>
      
      <main className="main">
        <div className="page-header">
          <h2>{activeCategoryData?.name}</h2>
          <p>{activeTool} - {isEncode ? 'Encode & Decode' : activeTool === 'hash' ? 'Generate Hashes' : activeTool === 'jwt' ? 'Decode JWT Token' : activeTool === 'grep' ? 'Test Regex Pattern' : activeTool}</p>
        </div>
        
        <div className="tool-container">
          <div className="tool-header">
            <h3>{activeCategoryData?.tools.find(t => t.id === activeTool)?.name}</h3>
            <select
              className="tool-select"
              value={activeTool}
              onChange={e => { setActiveTool(e.target.value); setInput(''); setInput2(''); setOutput(''); }}
            >
              {activeCategoryData?.tools.map(tool => (
                <option key={tool.id} value={tool.id}>{tool.name}</option>
              ))}
            </select>
          </div>
          
          {showHashOptions && (
            <div className="hash-options">
              {['MD5', 'SHA-1', 'SHA-256', 'SHA-512'].map(algo => (
                <label key={algo} className="hash-option">
                  <input
                    type="radio"
                    name="hashAlgo"
                    checked={hashAlgo === algo}
                    onChange={() => setHashAlgo(algo)}
                  />
                  <span>{algo}</span>
                </label>
              ))}
            </div>
          )}
          
          {showCaesarOptions && (
            <div className="hash-options">
              <span style={{ color: '#888', fontSize: '12px', marginRight: '12px' }}>Shift:</span>
              {[1, 2, 3, 4, 5, 13, 25].map(shift => (
                <button
                  key={shift}
                  className={`btn ${caesarShift === shift ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '4px 10px', fontSize: '12px' }}
                  onClick={() => setCaesarShift(shift)}
                >
                  {shift}
                </button>
              ))}
            </div>
          )}
          
          {showInfo && activeTool === 'ports' && (
            <div className="info-box">
              Common CTF ports: 22 (SSH), 80/443 (HTTP/S), 3306 (MySQL), 5432 (PostgreSQL), 6379 (Redis), 27017 (MongoDB)
            </div>
          )}
          
          {showInfo && activeTool === 'uuid' && (
            <div className="info-box">
              Click &quot;Generate&quot; to create a random UUID v4
            </div>
          )}
          
          {showGrepInput && (
            <div className="info-box">
              <strong>Pattern:</strong> Enter regex in first box<br/>
              <strong>Test String:</strong> Enter text to test in second box<br/>
              Flags: global, multiline enabled by default
            </div>
          )}
          
          {showHttpInfo && (
            <div className="info-box">
              <strong>Example input:</strong><br/>
              <code>GET /api/users HTTP/1.1<br/>
Host: example.com<br/>
Content-Type: application/json<br/>
<br/>
{"{"}name": "test"{"}"}</code>
            </div>
          )}
          
          <div className="tool-body">
            <div className="input-panel">
              <div className="panel-header">
                <span>{showGrepInput ? 'Regex Pattern' : activeTool === 'hashid' ? 'Hash to Identify' : 'Input'}</span>
                <div className="panel-actions">
                  <button className="btn btn-secondary" onClick={clearAll}>Clear</button>
                </div>
              </div>
              <textarea
                className="panel-textarea"
                placeholder={
                  isJwt ? 'Paste JWT token here...' : 
                  activeTool === 'diff' ? 'string1\n---\nstring2' : 
                  activeTool === 'http' ? 'Paste HTTP request here...' :
                  activeTool === 'hashid' ? 'e.g., 5d41402abc4b2a76b9719d911017c592' :
                  showGrepInput ? 'e.g., \d+ or [a-z]+' :
                  'Enter input...'
                }
                value={input}
                onChange={e => setInput(e.target.value)}
              />
            </div>
            
            {showGrepInput && (
              <div className="input-panel" style={{ borderLeft: '1px solid var(--border)', borderRight: 'none' }}>
                <div className="panel-header">
                  <span>Test String</span>
                </div>
                <textarea
                  className="panel-textarea"
                  placeholder="Enter text to match against..."
                  value={input2}
                  onChange={e => setInput2(e.target.value)}
                />
              </div>
            )}
            
            <div className="output-panel">
              <div className="panel-header">
                <span>Output</span>
                <div className="panel-actions">
                  <button className="btn btn-secondary" onClick={copyToClipboard}>Copy</button>
                </div>
              </div>
              {isJwt ? (
                <div className="jwt-parts">
                  {output && (() => {
                    try {
                      const parsed = JSON.parse(output);
                      return (
                        <>
                          <div className="jwt-part">
                            <div className="jwt-part-header">Header</div>
                            <div className="jwt-part-content">{parsed.header}</div>
                          </div>
                          <div className="jwt-part">
                            <div className="jwt-part-header">Payload</div>
                            <div className="jwt-part-content">{parsed.payload}</div>
                          </div>
                          <div className="jwt-part">
                            <div className="jwt-part-header">Signature</div>
                            <div className="jwt-part-content">{parsed.signature}</div>
                          </div>
                        </>
                      );
                    } catch {
                      return <div className="error-message">{output}</div>;
                    }
                  })()}
                </div>
              ) : isStringAnalysis ? (
                output && (
                  <div className="string-stats">
                    {Object.entries(JSON.parse(output)).map(([key, val]) => (
                      <div key={key} className="stat-card">
                        <div className="stat-label">{key}</div>
                        <div className="stat-value">{String(val)}</div>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <textarea
                  className="panel-textarea"
                  readOnly
                  value={output}
                  placeholder="Output will appear here..."
                />
              )}
            </div>
          </div>
          
          <div className="tool-actions">
            {isEncode && (
              <>
                <button className="btn btn-primary" onClick={() => process('encode')}>Encode</button>
                <button className="btn btn-secondary" onClick={() => process('decode')}>Decode</button>
              </>
            )}
            {activeTool === 'hash' && (
              <button className="btn btn-primary" onClick={() => process('hash')}>Generate Hash</button>
            )}
            {activeTool === 'hashid' && (
              <button className="btn btn-primary" onClick={() => process('identify')}>Identify</button>
            )}
            {activeTool === 'jwt' && (
              <button className="btn btn-primary" onClick={() => process('jwt')}>Decode JWT</button>
            )}
            {activeTool === 'caesar' && (
              <>
                <button className="btn btn-primary" onClick={() => process('encode')}>Encode (Shift)</button>
                <button className="btn btn-secondary" onClick={() => process('decode')}>Decode (Reverse)</button>
              </>
            )}
            {activeTool === 'baseconv' && (
              <button className="btn btn-primary" onClick={() => process('convert')}>Convert</button>
            )}
            {activeTool === 'timestamp' && (
              <button className="btn btn-primary" onClick={() => process('convert')}>Convert</button>
            )}
            {activeTool === 'ip' && (
              <button className="btn btn-primary" onClick={() => process('convert')}>Convert</button>
            )}
            {activeTool === 'hexdump' && (
              <button className="btn btn-primary" onClick={() => process('dump')}>Generate Hex Dump</button>
            )}
            {activeTool === 'string' && (
              <button className="btn btn-primary" onClick={() => process('analyze')}>Analyze</button>
            )}
            {activeTool === 'uuid' && (
              <button className="btn btn-primary" onClick={() => process('generate')}>Generate</button>
            )}
            {activeTool === 'grep' && (
              <button className="btn btn-primary" onClick={() => process('test')}>Test Regex</button>
            )}
            {activeTool === 'diff' && (
              <button className="btn btn-primary" onClick={() => process('diff')}>Compare</button>
            )}
            {activeTool === 'http' && (
              <button className="btn btn-primary" onClick={() => process('parse')}>Parse</button>
            )}
            {activeTool === 'ports' && (
              <button className="btn btn-primary" onClick={() => process('show')}>Show All</button>
            )}
            <button className="btn btn-secondary" onClick={clearAll}>Clear All</button>
          </div>
        </div>
      </main>
      
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
