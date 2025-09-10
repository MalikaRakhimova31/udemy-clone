"use client";

import Container from "@/shared/components/Container";
import { Button } from "@/shared/ui/button";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  return (
    <div className="bg-white shadow-xs border-b ">
      <Container>
        <div className="flex flex-row justify-between items-center h-16 ">
          {/* flex fixed top-0 left-0 right-0 z-50 */}
          <p className="text-2xl">Udemy</p>
          <div className="flex items-center gap-2">
            <Button onClick={() => router.push("/login")} variant={"outline"}>
              Log in
            </Button>
            <Button onClick={() => router.push("/register")}>Sign up</Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
