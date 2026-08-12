import { useLikeButton } from "./useLikeButton";

export const PostCard = () => {
    const post = {like: 0, count: 0}
    const { liked, count, toggleLike } = useLikeButton(post.like, post.count);

    return (
        <div className="w-80 border rounded-xl bg-white p-4 shadow-sm">
            <p>Some Post</p>
            <div className="flex items-center gap-2 mt-3">
                <button onClick={toggleLike} className="transition-transform active:scale-125 focus:outline-none">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        className={`w-7 h-7 transition-colors ${
                            liked
                                ? "fill-red-500 stroke-red-500"
                                : "fill-none stroke-black"
                        }`}
                        strokeWidth="2"
                    >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </button>
            </div>

            {/* Like Count */}
            <p className="font-semibold text-sm mt-1">{count} likes</p>
        </div>
    );
};
