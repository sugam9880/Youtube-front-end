import { useMutation } from "@tanstack/react-query";
import { fetchWithAuth } from "../Fetch/FetchWithAuth";
import { useQueryClient } from "@tanstack/react-query";
import { ThumbsUp, MessageSquare, MoreVertical } from "lucide-react";

export default function Comment({ comment, setComment, videoId, comments }) {
  const queryClient = useQueryClient();
  const commentMutation = useMutation({
    mutationFn: async () => {
      const response = await fetchWithAuth(
        // `http://localhost:8000/api/v1/comment/addingcomment/comment/${videoId}`,
        `https://you-tube-backend-ufwy.onrender.com/api/v1/comment/addingcomment/comment/${videoId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            comment: comment,
          }),
        },
      );

      if (!response.success) {
        throw new Error(response.message || "Failed to add comment");
      }

      return response;
    },

    onMutate: () => {
      console.log("Loading...");
    },

    onSuccess: (data) => {
      console.log("Comment added:", data);
      setComment("");
      queryClient.invalidateQueries({
        queryKey: ["commentData", videoId],
      });
    },

    onError: (error) => {
      console.error("Comment error:", error);
    },
  });

  const actionBtn =
    "flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold text-zinc-500 transition hover:bg-zinc-100 hover:text-indigo-600";

  return (
    <div className="mt-3">
      {/* COMMENT BUTTONS */}
      {comment && (
        <div className="animate-fade flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setComment("")}
            className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-zinc-600 transition hover:bg-zinc-100"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={commentMutation.isPending}
            onClick={() => {
              if (!comment.trim()) return;

              commentMutation.mutate();
            }}
            className="cursor-pointer rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 transition hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {commentMutation.isPending ? "Commenting..." : "Comment"}
          </button>
        </div>
      )}

      {/* ALL COMMENTS */}
      <div className="mt-8 space-y-6">
        {comments && comments.length > 0 ? (
          comments.map((data, index) => (
            <div key={data._id || index} className="animate-rise flex gap-3">
              {/* AVATAR */}
              <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 ring-2 ring-white shadow-sm">
                {data.commenter?.avatar ? (
                  <img
                    src={data.commenter.avatar}
                    alt={data.commenter.fullName || "User"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-bold text-white">
                    {data.commenter?.fullName?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                )}
              </div>

              {/* COMMENT CONTENT */}
              <div className="min-w-0 flex-1">
                <div className="rounded-2xl rounded-tl-md bg-zinc-100/70 px-4 py-3">
                  <div className="flex flex-wrap items-center gap-x-2">
                    <h3 className="text-sm font-bold text-zinc-900">
                      {data.commenter?.fullName || "Unknown User"}
                    </h3>
                    <span className="text-xs text-zinc-500">
                      @{data.commenter?.userName || "user"}
                    </span>
                  </div>

                  <p className="mt-1 break-words text-sm leading-6 text-zinc-800">
                    {data.comment}
                  </p>
                </div>

                {/* COMMENT ACTIONS */}
                <div className="mt-1.5 flex items-center gap-1 pl-1">
                  <button type="button" className={actionBtn}>
                    <ThumbsUp size={14} /> Like
                  </button>
                  <button type="button" className={actionBtn}>
                    <MessageSquare size={14} /> Reply
                  </button>
                  <button type="button" className={actionBtn} aria-label="More">
                    <MoreVertical size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="rounded-2xl border border-dashed border-zinc-200 py-8 text-center text-sm text-zinc-500">
            No comments yet. Be the first to share your thoughts.
          </p>
        )}
      </div>
    </div>
  );
}
