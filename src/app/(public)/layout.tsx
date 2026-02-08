import { Header } from "@/src/components/Header";
import { PropsWithChildren } from "react";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen ">
      <Header />
      <div className="w-full max-w-full flex justify-center px-4 py8">
        {children}
      </div>
    </div>
  );
}
