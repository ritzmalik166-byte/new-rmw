"use client";

import Link from "next/link";
import { useRef } from "react";

type Tag = { label: string; href: string | null };

function Chip({ tag }: { tag: Tag }) {
  return tag.href ? (
    <Link href={tag.href} className="blog-tag-chip">#{tag.label}</Link>
  ) : (
    <span className="blog-tag-chip">#{tag.label}</span>
  );
}

/** First few tags inline; the rest behind a "+N more" button that opens a small modal. */
export function BlogTags({ tags, visible = 6 }: { tags: Tag[]; visible?: number }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shown = tags.slice(0, visible);
  const hidden = tags.length - shown.length;

  return (
    <>
      <div className="blog-post-tag-list">
        {shown.map((tag) => <Chip key={tag.label} tag={tag} />)}
        {hidden > 0 && (
          <button
            type="button"
            className="blog-tag-chip blog-tag-more"
            onClick={() => dialogRef.current?.showModal()}
            aria-haspopup="dialog"
          >
            +{hidden} more
          </button>
        )}
      </div>

      {hidden > 0 && (
        <dialog
          ref={dialogRef}
          className="blog-tags-dialog"
          aria-labelledby="blog-tags-dialog-title"
          onClick={(e) => { if (e.target === e.currentTarget) dialogRef.current?.close(); }}
        >
          <div className="blog-tags-dialog-head">
            <h2 id="blog-tags-dialog-title" className="blog-post-footer-label">All tags ({tags.length})</h2>
            <button type="button" className="blog-tags-dialog-close" onClick={() => dialogRef.current?.close()} aria-label="Close">
              ×
            </button>
          </div>
          <div className="blog-post-tag-list">
            {tags.map((tag) => <Chip key={tag.label} tag={tag} />)}
          </div>
        </dialog>
      )}
    </>
  );
}
