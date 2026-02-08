import { Tweet } from "./Tweet";
import { TweetForm } from "./TweetForm";

export default function Home() {
  return (
    <>
      <div>
        <div>
          <h1 className="text-3xl font-bold m-6">Home</h1>
          <TweetForm />
          <div className="pt-3"></div>
          <Tweet
            tweet={{ author: "lol", text: "Pop eee fefefef efmemfkemfk" }}
          />
        </div>
      </div>
    </>
  );
}
