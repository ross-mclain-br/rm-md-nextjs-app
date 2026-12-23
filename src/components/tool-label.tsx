import type { Tool } from '@/content/tools';

export const ToolLabel = ({ tool }: { tool: Tool }) => (
  <>
    {tool.path ? (
      <svg className="tool-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d={tool.path} fill={tool.color} />
      </svg>
    ) : (
      <span className="tool-letter" aria-hidden="true">
        {tool.letter}
      </span>
    )}
    <span>{tool.name}</span>
  </>
);
