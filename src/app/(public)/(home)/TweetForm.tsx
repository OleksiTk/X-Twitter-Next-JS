import { postTweets } from "@/src/server-actions/post-tweets";

export function TweetForm() {
  return (
    <form
      className="border border-white/10 rounded-2xl p-4 bg-neutral-900 text-white space-y-3"
      action={postTweets}
    >
      <input
        type="content"
        placeholder="Whats happening"
        className="w-full bg-transparent outline-none text-sm placeholder-gray-500"
      />
      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-2xl hover:bg-gray-200 transition"
        >
          Tweet
        </button>
      </div>
    </form>
  );
}
