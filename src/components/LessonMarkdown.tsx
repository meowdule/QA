import type { Components } from 'react-markdown';
import ReactMarkdown from 'react-markdown';
import { Link } from 'react-router-dom';
import remarkGfm from 'remark-gfm';

const markdownComponents: Components = {
  h2: ({ children }) => <h2 className="md-h2">{children}</h2>,
  h3: ({ children }) => <h3 className="md-h3">{children}</h3>,
  p: ({ children }) => <p className="md-p">{children}</p>,
  ul: ({ children }) => <ul className="md-ul">{children}</ul>,
  ol: ({ children }) => <ol className="md-ol">{children}</ol>,
  li: ({ children }) => <li className="md-li">{children}</li>,
  strong: ({ children }) => <strong className="md-strong">{children}</strong>,
  em: ({ children }) => <em className="md-em">{children}</em>,
  hr: () => <hr className="md-hr" />,
  blockquote: ({ children }) => (
    <blockquote className="md-callout">{children}</blockquote>
  ),
  table: ({ children }) => (
    <div className="md-table-wrap">
      <table className="md-table">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead>{children}</thead>,
  tbody: ({ children }) => <tbody>{children}</tbody>,
  tr: ({ children }) => <tr>{children}</tr>,
  th: ({ children }) => <th>{children}</th>,
  td: ({ children }) => <td>{children}</td>,
  pre: ({ children }) => <pre className="md-pre">{children}</pre>,
  code: ({ className, children, ...props }) => {
    const isBlock = Boolean(className);
    return (
      <code className={isBlock ? className : 'md-code-inline'} {...props}>
        {children}
      </code>
    );
  },
  a: ({ href, children, className, title }) => {
    if (href?.startsWith('/')) {
      return (
        <Link to={href} className={className} title={title}>
          {children}
        </Link>
      );
    }
    return (
      <a
        href={href}
        className={className}
        title={title}
        target="_blank"
        rel="noreferrer"
      >
        {children}
      </a>
    );
  },
};

interface LessonMarkdownProps {
  markdown: string;
}

export function LessonMarkdown({ markdown }: LessonMarkdownProps) {
  return (
    <div className="lesson-markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
