import { useState } from 'react';
import { Check, MessageSquare, Send, Trash2, X } from 'lucide-react';
import type { DiagramComment } from '../../types';

export function CommentComposer({
  x,
  y,
  text,
  onTextChange,
  onCancel,
  onPost,
}: {
  x: number;
  y: number;
  text: string;
  onTextChange: (value: string) => void;
  onCancel: () => void;
  onPost: (trimmed: string) => void;
}) {
  return (
    <div
      style={{ left: x, top: y }}
      onMouseDown={(e) => e.stopPropagation()}
      className="pointer-events-auto absolute z-30 w-64 rounded-xl border border-cyan-400/60 bg-rock-925 p-3 shadow-2xl space-y-2"
    >
      <div className="flex items-center justify-between text-xs font-semibold text-cyan-300">
        <span>New comment</span>
        <button type="button" onClick={onCancel} className="text-rock-400 hover:text-rock-0">
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <textarea
        autoFocus
        rows={2}
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="Write a comment or review note..."
        className="w-full rounded-lg bg-rock-900 border border-rock-750 px-2.5 py-1.5 text-xs text-rock-0 focus:outline-none focus:border-cyan-400"
      />
      <div className="flex justify-end gap-1.5">
        <button
          type="button"
          onClick={onCancel}
          className="px-2 py-1 rounded text-xs text-rock-400 hover:text-rock-0"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => {
            if (!text.trim()) return;
            onPost(text.trim());
          }}
          className="px-2.5 py-1 rounded-md bg-n8n-400 hover:bg-n8n-500 text-white text-xs font-semibold"
        >
          Post
        </button>
      </div>
    </div>
  );
}

function CommentThread({
  comment: c,
  replyText,
  onReplyTextChange,
  onReply,
  onToggleResolve,
  onDelete,
}: {
  comment: DiagramComment;
  replyText: string;
  onReplyTextChange: (value: string) => void;
  onReply: (trimmed: string) => void;
  onToggleResolve: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="absolute left-9 top-0 w-72 rounded-xl border border-rock-750 bg-rock-925 p-3 shadow-2xl space-y-2.5 text-xs">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-semibold text-cyan-300">{c.author}</div>
          <div className="text-[10px] text-rock-500">{c.createdAt}</div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleResolve}
            className="px-1.5 py-0.5 rounded bg-rock-800 hover:bg-rock-700 text-[10px] text-emerald-400"
          >
            {c.resolved ? 'Reopen' : 'Resolve'}
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="text-rock-500 hover:text-red-400 p-0.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <p className="text-rock-100 leading-relaxed">{c.text}</p>

      {c.replies.length > 0 && (
        <div className="border-t border-rock-800 pt-2 space-y-1.5">
          {c.replies.map((r) => (
            <div key={r.id} className="rounded-lg bg-rock-900 p-2">
              <div className="flex justify-between text-[10px]">
                <span className="font-semibold text-rock-200">{r.author}</span>
                <span className="text-rock-500">{r.createdAt}</span>
              </div>
              <p className="mt-0.5 text-rock-300">{r.text}</p>
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!replyText.trim()) return;
          onReply(replyText.trim());
        }}
        className="flex gap-1.5 pt-1 border-t border-rock-800"
      >
        <input
          value={replyText}
          onChange={(e) => onReplyTextChange(e.target.value)}
          placeholder="Reply..."
          className="flex-1 rounded-md bg-rock-900 border border-rock-750 px-2 py-1 text-xs text-rock-0 focus:outline-none focus:border-cyan-400"
        />
        <button
          type="submit"
          className="h-7 w-7 rounded-md bg-rock-800 hover:bg-rock-700 flex items-center justify-center text-cyan-300"
        >
          <Send className="w-3 h-3" />
        </button>
      </form>
    </div>
  );
}

interface CommentLayerProps {
  comments: DiagramComment[];
  openCommentId: string | null;
  onOpenCommentChange: (id: string | null) => void;
  onReplyComment: (commentId: string, text: string) => void;
  onToggleResolveComment: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
}

export function CommentLayer({
  comments,
  openCommentId,
  onOpenCommentChange,
  onReplyComment,
  onToggleResolveComment,
  onDeleteComment,
}: CommentLayerProps) {
  const [replyText, setReplyText] = useState('');

  return (
    <>
      {comments.map((c) => {
        const isOpen = openCommentId === c.id;
        return (
          <div
            key={c.id}
            style={{ left: c.x, top: c.y }}
            onMouseDown={(e) => e.stopPropagation()}
            className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 z-20"
          >
            <button
              type="button"
              onClick={() => onOpenCommentChange(isOpen ? null : c.id)}
              className={`h-7 w-7 rounded-full flex items-center justify-center shadow-lg border-2 border-rock-925 transition ${
                c.resolved ? 'bg-emerald-500 text-white' : 'bg-n8n-400 text-neutral-900'
              }`}
              title={c.text}
            >
              {c.resolved ? <Check className="w-3.5 h-3.5" /> : <MessageSquare className="w-3.5 h-3.5" />}
            </button>

            {isOpen && (
              <CommentThread
                comment={c}
                replyText={replyText}
                onReplyTextChange={setReplyText}
                onReply={(trimmed) => {
                  onReplyComment(c.id, trimmed);
                  setReplyText('');
                }}
                onToggleResolve={() => onToggleResolveComment(c.id)}
                onDelete={() => {
                  onDeleteComment(c.id);
                  onOpenCommentChange(null);
                }}
              />
            )}
          </div>
        );
      })}
    </>
  );
}
