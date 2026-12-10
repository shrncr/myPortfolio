"use client";
import React from 'react'
import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import type { Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import NextImage from 'next/image';
import type { ComponentPropsWithoutRef } from 'react'
import b from '../blog.module.css';

interface BlogContentProps {
  content: string;
  widgets?: Record<string, string>;
}

// Widget component that renders HTML and executes scripts
function WidgetRenderer({ widgetId, html }: { widgetId: string; html: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Extract and execute scripts
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    
    const scripts = Array.from(tempDiv.querySelectorAll('script'));
    
    // Remove scripts from temp div
    scripts.forEach(script => script.remove());

    // Set the HTML without scripts first
    if (containerRef.current) {
      containerRef.current.innerHTML = tempDiv.innerHTML;
      
      // Execute scripts in order, waiting for external scripts to load
      const executeScripts = async () => {
        for (const oldScript of scripts) {
          const newScript = document.createElement('script');
          
          if (oldScript.src) {
            // External script - wait for it to load
            await new Promise<void>((resolve, reject) => {
              newScript.src = oldScript.src;
              newScript.onload = () => resolve();
              newScript.onerror = () => reject(new Error(`Failed to load script: ${oldScript.src}`));
              document.head.appendChild(newScript);
            });
          } else {
            // Inline script - execute immediately
            newScript.textContent = oldScript.textContent;
            containerRef.current?.appendChild(newScript);
          }
        }
      };
      
      executeScripts().catch(err => {
        console.error('Error executing widget scripts:', err);
      });
    }
  }, [html]);

  return (
    <div
      ref={containerRef}
      className={`widget-container ${b.widget}`}
      data-widget={widgetId}
    />
  );
}

/** Renders a post's markdown, with widgets placed at ::widget:id:: markers. */
export default function BlogContent({ content, widgets }: BlogContentProps) {
  const articleRef = useRef<HTMLElement>(null);

  // Split content by widget markers and create an array of content pieces and widgets
  const contentParts: Array<{ type: 'markdown' | 'widget'; content: string; widgetId?: string }> = [];
  
  if (widgets) {
    const widgetRegex = /::widget:([a-z-]+)::/g;
    let lastIndex = 0;
    let match;

    while ((match = widgetRegex.exec(content)) !== null) {
      // Add markdown content before this widget
      if (match.index > lastIndex) {
        contentParts.push({
          type: 'markdown',
          content: content.slice(lastIndex, match.index)
        });
      }
      
      // Add widget
      const widgetId = match[1];
      if (widgets[widgetId]) {
        contentParts.push({
          type: 'widget',
          content: widgets[widgetId],
          widgetId
        });
      }
      
      lastIndex = match.index + match[0].length;
    }
    
    // Add remaining markdown content
    if (lastIndex < content.length) {
      contentParts.push({
        type: 'markdown',
        content: content.slice(lastIndex)
      });
    }
  } else {
    contentParts.push({ type: 'markdown', content });
  }

  // Most styling comes from .article in blog.module.css; these only change structure.
  const markdownComponents: Partial<Components> = {
    // Paragraphs that hold an image become divs, since a figure can't sit inside a <p>.
    p: ({ node, children }) => {
      // Check the parsed markdown, not the React children: img is swapped for a custom component.
      const hasImage = node?.children.some((c) => c.type === 'element' && c.tagName === 'img');
      return hasImage ? <div className={b.para}>{children}</div> : <p>{children}</p>;
    },

    // External links open in a new tab; in-page anchors don't.
    a: ({ href, children }: ComponentPropsWithoutRef<'a'>) =>
      href?.startsWith('#') ? (
        <a href={href}>{children}</a>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      ),

    // A numeric title caps the image's width in px, so small screenshots aren't stretched:
    // ![caption](/blog/post/image.png "280")
    img: ({ src, alt, title }: { src?: string; alt?: string; title?: string }) => {
      const maxWidth = title && /^\d+$/.test(title) ? `${title}px` : undefined;
      return (
        <figure style={maxWidth ? { maxWidth, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
          <NextImage src={src || ''} alt={alt || ''} width={1200} height={675} />
          {alt && <figcaption>{alt}</figcaption>}
        </figure>
      );
    },

    table: ({ children }: ComponentPropsWithoutRef<'table'>) => (
      <div className={b.tableWrap}>
        <table>{children}</table>
      </div>
    ),
  };

  return (
    <article ref={articleRef} className={b.article}>
      {contentParts.map((part, index) => {
        if (part.type === 'widget' && part.widgetId) {
          return (
            <WidgetRenderer
              key={`widget-${part.widgetId}-${index}`}
              widgetId={part.widgetId}
              html={part.content}
            />
          );
        } else {
          return (
            <div key={`markdown-${index}`} className={b.md}>
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {part.content}
              </ReactMarkdown>
            </div>
          );
        }
      })}
    </article>
  );
}