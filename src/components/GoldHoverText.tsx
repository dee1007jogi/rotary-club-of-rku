import React, { useEffect, useRef } from 'react';

interface GoldHoverTextProps {
  children: React.ReactNode;
  radius?: number;
  className?: string;
  as?: React.ElementType;
}

export default function GoldHoverText({
  children,
  radius = 44,
  className = '',
  as: Component = 'div',
}: GoldHoverTextProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ── split all text nodes into character spans ──
    const wrapCharacters = (node: Node) => {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => {
          if (n.textContent?.trim() === '') return NodeFilter.FILTER_REJECT;
          // Skip if already wrapped
          if (n.parentElement?.classList.contains('char-span')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        },
      });

      const textNodes: Node[] = [];
      let current = walker.nextNode();
      while (current) {
        textNodes.push(current);
        current = walker.nextNode();
      }

      textNodes.forEach((textNode) => {
        const parent = textNode.parentNode;
        if (!parent) return;
        const text = textNode.textContent || '';
        const chars = text.split('').map((ch) => (ch === ' ' ? '\u00A0' : ch));
        const fragment = document.createDocumentFragment();
        chars.forEach((char) => {
          const span = document.createElement('span');
          // Add default transition and pointer-events classes
          span.className = 'char-span inline-block transition-all duration-[450ms] ease-out pointer-events-none';
          span.textContent = char;
          fragment.appendChild(span);
        });
        parent.replaceChild(fragment, textNode);
      });
    };

    // Safe to run on mount
    wrapCharacters(container);

    const charSpans = container.querySelectorAll('.char-span');
    let mouseX = -9999;
    let mouseY = -9999;

    const updateChars = () => {
      const radiusSq = radius * radius;
      for (let i = 0; i < charSpans.length; i++) {
        const span = charSpans[i] as HTMLElement;
        const rect = span.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = mouseX - cx;
        const dy = mouseY - cy;
        const distSq = dx * dx + dy * dy;

        if (distSq <= radiusSq) {
          // Add gold text color and drop shadow
          span.classList.add('text-[#F7A81B]', 'drop-shadow-[0_0_8px_rgba(247,168,27,0.6)]');
        } else {
          span.classList.remove('text-[#F7A81B]', 'drop-shadow-[0_0_8px_rgba(247,168,27,0.6)]');
        }
      }
    };

    const updateMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      updateChars();
    };

    const resetGold = () => {
      mouseX = -9999;
      mouseY = -9999;
      for (let i = 0; i < charSpans.length; i++) {
        const span = charSpans[i] as HTMLElement;
        span.classList.remove('text-[#F7A81B]', 'drop-shadow-[0_0_8px_rgba(247,168,27,0.6)]');
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      mouseX = touch.clientX;
      mouseY = touch.clientY;
      updateChars();
    };

    window.addEventListener('mousemove', updateMouse, { passive: true });
    window.addEventListener('mouseleave', resetGold);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', resetGold, { passive: true });
    window.addEventListener('touchcancel', resetGold, { passive: true });

    return () => {
      window.removeEventListener('mousemove', updateMouse);
      window.removeEventListener('mouseleave', resetGold);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', resetGold);
      window.removeEventListener('touchcancel', resetGold);
    };
  }, [radius]);

  return (
    <Component ref={containerRef} className={`gold-target ${className}`}>
      {children}
    </Component>
  );
}
