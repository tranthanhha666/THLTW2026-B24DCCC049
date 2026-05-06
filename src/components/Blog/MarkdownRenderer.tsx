import React, { useMemo } from 'react';
import '@/components/Blog/MarkdownRenderer.less';

let ReactMarkdown: any;
try {
  ReactMarkdown = require('react-markdown').default;
  var remarkGfm: any;
  var rehypeHighlight: any;
  try {
    remarkGfm = require('remark-gfm').default;
  } catch (e) {}
  try {
    rehypeHighlight = require('rehype-highlight').default;
  } catch (e) {}
} catch (e) {
  ReactMarkdown = null;
}

import styles from './MarkdownRenderer.less';

interface MarkdownRendererProps {
  content: string;
}

const SimpleMarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const html = useMemo(() => {
    let html = content;
    
    // Headers
    html = html.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');
    
    // Bold and italic
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Code blocks
    html = html.replace(/```(.*?)```/gs, '<pre><code>$1</code></pre>');
    
    // Inline code
    html = html.replace(/`(.*?)`/g, '<code class="inline-code">$1</code>');
    
    // Links
    html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    
    // Line breaks
    html = html.replace(/\n/g, '<br />');
    
    return html;
  }, [content]);

  return (
    <div
      className={styles.markdownWrapper}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  const memoizedContent = useMemo(() => content, [content]);

  if (!ReactMarkdown) {
    return <SimpleMarkdownRenderer content={memoizedContent} />;
  }
  return (
    <div className={styles.markdownWrapper}>
      <ReactMarkdown
        remarkPlugins={remarkGfm ? [remarkGfm] : []}
        rehypePlugins={rehypeHighlight ? [rehypeHighlight] : []}
        components={{
          h1: ({ node, ...props }) => <h1 {...props} className={styles.h1} />,
          h2: ({ node, ...props }) => <h2 {...props} className={styles.h2} />,
          h3: ({ node, ...props }) => <h3 {...props} className={styles.h3} />,
          h4: ({ node, ...props }) => <h4 {...props} className={styles.h4} />,
          p: ({ node, ...props }) => <p {...props} className={styles.paragraph} />,
          ul: ({ node, ...props }) => <ul {...props} className={styles.ul} />,
          ol: ({ node, ...props }) => <ol {...props} className={styles.ol} />,
          li: ({ node, ...props }) => <li {...props} className={styles.li} />,
          blockquote: ({ node, ...props }) => <blockquote {...props} className={styles.blockquote} />,
          code: ({ node, inline, ...props }: any) =>
            inline ? (
              <code {...props} className={styles.inlineCode} />
            ) : (
              <code {...props} className={styles.codeBlock} />
            ),
          pre: ({ node, ...props }) => <pre {...props} className={styles.pre} />,
          table: ({ node, ...props }) => <table {...props} className={styles.table} />,
          th: ({ node, ...props }) => <th {...props} className={styles.th} />,
          td: ({ node, ...props }) => <td {...props} className={styles.td} />,
          a: ({ node, ...props }: any) => <a {...props} className={styles.link} target="_blank" rel="noreferrer" />,
          img: ({ node, ...props }: any) => <img {...props} className={styles.image} />,
        }}
      >
        {memoizedContent}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;
