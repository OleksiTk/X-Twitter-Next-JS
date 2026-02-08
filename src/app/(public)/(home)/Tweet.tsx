import { ITweet } from "@/src/shared/types/tweets.inteface";
import Image from "next/image";
import { TWEETS } from "@/src/shared/data/tweet.data";
import Link from "next/link";
import { PAGES } from "@/src/config/pages.config";
interface props {
  tweet: ITweet;
}

export function Tweet({ tweet }: props) {
  return (
    <div className="flex flex-col gap-3 ">
      {TWEETS.map((item, index) => (
        <div
          key={index}
          className="border border-white/10 rounded-2xl p-4 bg-black text-white shadow-md w-96"
        >
          <div className="flex items-center gap-3 mb-2">
            <Image src="/x.svg" alt="Twitter" width={24} height={24} />
            <Link href={PAGES.PROFILE(item.author)} className="font-semibold">
              @{item.author}
            </Link>
          </div>
          <p className="text-white/90">{item.text}</p>
        </div>
      ))}
    </div>
  );
}
