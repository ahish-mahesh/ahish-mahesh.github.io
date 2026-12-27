import type { SkillRow } from './types.ts';

export const neofetchTitle = 'ahish@montreal';

export const neofetchLogo = String.raw`  ___  __  __
 / _ \|  \/  |
| |_| | |\/| |
|  _  | |  | |
|_| |_|_|  |_|`;

export const skills: readonly SkillRow[] = [
  { key: 'languages', values: ['C#/.NET', 'C++', 'TypeScript/JavaScript', 'Python', 'SQL', 'AL'] },
  {
    key: 'backend',
    values: [
      'REST APIs',
      'ASP.NET Core',
      'Entity Framework',
      'Node.js',
      'Supabase (Auth, Edge Functions)',
      'Google Sign-In',
      'event-driven apps',
    ],
  },
  {
    key: 'interfaces',
    values: ['React', 'React Native', 'HTML/CSS', 'Three.js', 'WPF (MVVM)'],
  },
  {
    key: 'data',
    values: [
      'SQL Server (HA)',
      'PostgreSQL',
      'SQLite',
      'Firestore',
      'query tuning',
      'schema migration',
    ],
  },
  {
    key: 'devops',
    values: [
      'Azure DevOps',
      'Jenkins',
      'CI/CD',
      'MSTest',
      'TDD',
      'Git',
      'Docker',
      'Google Cloud',
      'Linux',
    ],
  },
  {
    key: 'ai tooling',
    values: [
      'Claude Code',
      'Codex',
      'Antigravity',
      'MCP servers',
      'Graphify',
      'custom agent skills',
    ],
  },
  {
    key: 'llm',
    values: [
      'Gemini API',
      'context caching',
      'prompt engineering',
      'llama.cpp',
      'llama-cpp-python',
    ],
  },
  { key: 'models', values: ['Qwen 2.5', 'TinyLlama', 'Phi-2', 'Whisper'] },
  { key: 'erp', values: ['Microsoft Dynamics 365 Business Central (AL)'] },
  { key: 'spoken', values: ['English', 'Tamil', 'Malayalam (conversational)', 'French (B1)'] },
];
