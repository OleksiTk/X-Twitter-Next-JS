import { Metadata } from "next";
import ExploreParams from "./Explore";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Explore",
};

export default function Explore() {
  return (
    <>
      <div>
        <div>
          <Suspense>
            <ExploreParams />
          </Suspense>
        </div>
      </div>
    </>
  );
}
