"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Container from "@/shared/components/Container";
import { Button } from "@/shared/ui/button";
import { useRouter } from "next/navigation";

const SLIDE_INTERVAL = 5000; // 10s

export default function Banner() {
  const router = useRouter();
  return (
    <div className="bg-[#E8F6F3] py-8">
      <Container>
        <div className="w-full h-[460px] flex flex-row items-center justify-between bg-transparent p-12 rounded-2xl">
          <div className="flex flex-col space-y-4">
            <h1 className="text-white font-bold text-2xl">
              Welcome to Udemy Clone
            </h1>
            <p className="text-white">Discover</p>
            <Button
              className="w-fit"
              variant={"default"}
              onClick={() => router.push("/login")}
            >
              TRY IT FREE
            </Button>
          </div>
          <div className=" overflow-hidden relative w-[30%] h-[100%]">
            <Image
              src={"/images/banner-2.webp"}
              alt={"banner image"}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
