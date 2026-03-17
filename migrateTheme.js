import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const directories = ['src/pages', 'src/components'];

// Add space prefixes to ensure we match as a full class name and not substrings
// Alternatively, replace on a token level
function replaceInContent(content) {
  let updated = content;

  const replaceMap = {
    'glass-card': 'zentra-card',
    'glass-panel': 'zentra-card',
    'premium-table': 'w-full text-left',
    // Text colors
    'text-white': 'text-gray-900',
    'text-slate-100': 'text-gray-900',
    'text-slate-300': 'text-gray-700',
    'text-slate-400': 'text-gray-500',
    'text-slate-500': 'text-gray-400',
    'hover:text-white': 'hover:text-gray-900',
    'hover:text-slate-300': 'hover:text-gray-600',
    'hover:text-slate-100': 'hover:text-gray-800',
    
    // Backgrounds
    'bg-white/5': 'bg-white',
    'bg-white/10': 'bg-gray-50',
    'hover:bg-white/10': 'hover:bg-gray-50',
    'hover:bg-white/5': 'hover:bg-white',
    'bg-slate-900/50': 'bg-white',
    'bg-slate-950/50': 'bg-white',
    'bg-slate-900/10': 'bg-gray-50',
    
    // Borders
    'border-white/5': 'border-gray-100',
    'border-white/10': 'border-gray-200',
    'hover:border-white/10': 'hover:border-gray-200',
    
    // Effects
    'backdrop-blur-xl': '',
    'shadow-\\[0_0_8px_rgba\\(99\\,102\\,241\\,0\\.6\\)\\]': 'shadow-sm',
    'shadow-brand-500/20': 'shadow-sm',
    'text-gradient': 'text-brand-600',
    // Buttons
    'btn-ghost': 'px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm',
    'btn-premium': 'px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm',
    'bg-brand-500 text-gray-900 shadow-lg shadow-sm': 'bg-blue-50 text-blue-600 shadow-sm font-bold',
    'bg-brand-500/10 text-brand-400': 'bg-blue-50 text-blue-600',
    'text-gray-900 shadow-lg shadow-sm': 'text-white shadow-sm',
    'text-slate-200': 'text-gray-900',
    'text-emerald-400': 'text-green-600',
    'bg-emerald-500/10 text-emerald-400': 'bg-green-50 text-green-700 border-green-100',
    'bg-rose-500/10 text-rose-400': 'bg-red-50 text-red-700 border-red-100',
    'text-rose-400': 'text-red-600',
    'text-rose-500/50': 'text-red-500',
    'text-emerald-500/50': 'text-green-500',
    'text-amber-400': 'text-amber-600',
    'bg-amber-500/10 text-amber-400 border-amber-500/20': 'bg-amber-50 text-amber-700 border-amber-100',
    'bg-slate-500/10 text-gray-500': 'bg-gray-100 text-gray-600 border-gray-200',
    'bg-brand-500/10 text-brand-400 border-brand-500/20': 'bg-blue-50 text-blue-700 border-blue-100',
    'bg-indigo-500/10 text-indigo-400 border-indigo-500/20': 'bg-indigo-50 text-indigo-700 border-indigo-100',
    'bg-rose-500/20 text-rose-400': 'bg-red-100 text-red-700',
    'bg-white/2': 'bg-gray-50',
    'bg-slate-900': 'bg-white',
    'text-slate-600': 'text-gray-400',
    
    // QuotesList and others
    'page-header': 'flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6',
    'page-title': 'text-3xl font-bold tracking-tight text-gray-900',
    'btn-primary': 'px-4 py-2 bg-blue-600 text-white border border-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2 text-xs font-bold',
    'btn-outline': 'px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors shadow-sm',
    'card': 'zentra-card',
    'data-table': 'w-full text-left',
    'table-container': 'overflow-x-auto',
    'badge': 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold',
    'active': 'bg-blue-50 text-blue-600 shadow-sm font-bold',
    'text-\\[var\\(--color-text-muted\\)\\]': 'text-gray-500',
    'text-\\[var\\(--color-text\\)\\]': 'text-gray-900',
    'border-\\[var\\(--color-border\\)\\]': 'border-gray-100',
    'bg-\\[var\\(--color-surface-2\\)\\]': 'bg-gray-50',
    'bg-brand-500/5': 'bg-blue-50/50',
    'bg-emerald-500/10': 'bg-green-50',
    'bg-\\[var\\(--color-success\\)\\]/10': 'bg-green-50',
    'text-\\[var\\(--color-success\\)\\]': 'text-green-700',
    'bg-\\[var\\(--color-danger\\)\\]/10': 'bg-red-50',
    'text-\\[var\\(--color-danger\\)\\]': 'text-red-700',
    'bg-\\[var\\(--color-warning\\)\\]/10': 'bg-amber-50',
    'text-\\[var\\(--color-warning\\)\\]': 'text-amber-700',
    'bg-\\[var\\(--color-surface-3\\)\\]': 'bg-gray-100',
    'text-\\[var\\(--color-text-dim\\)\\]': 'text-gray-500',
  };

  for (const [key, value] of Object.entries(replaceMap)) {
    // We only replace exact whole words for classes. 
    // This regex ensures we match standard tailwind classes
    // e.g. "text-white" surrounded by quotes or spaces.
    const rule = new RegExp(`(?<=\\s|["'\`])${key}(?=\\s|["'\`])`, 'g');
    updated = updated.replace(rule, value);
  }

  // Also catch edge cases where classes are at end of string or beginning
  return updated;
}

function processDir(dir) {
  const fullDirPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullDirPath)) return;
  const files = fs.readdirSync(fullDirPath);
  for (const file of files) {
    const fullPath = path.join(fullDirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(path.join(dir, file));
    } else if (fullPath.endsWith('.tsx')) {
      if (fullPath.includes('Dashboard.tsx')) continue;

      let content = fs.readFileSync(fullPath, 'utf8');
      const updated = replaceInContent(content);
      if (content !== updated) {
        fs.writeFileSync(fullPath, updated, 'utf8');
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

directories.forEach(processDir);
console.log("Migration complete.");
