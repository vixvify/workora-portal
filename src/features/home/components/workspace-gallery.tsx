"use client";

import IconButton from "@mui/material/IconButton";
import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/shared/components/ui/icon";

const photos = [
  { image: "hero-editorial", alt: "ผู้คนทำงานร่วมกันในพื้นที่ริมหน้าต่าง" },
  { image: "hero", alt: "โต๊ะทำงานริมหน้าต่างที่มองเห็นต้นไม้" },
  { image: "lounge", alt: "มุมพักผ่อนและนั่งคุยในพื้นที่ส่วนกลาง" },
];

export function WorkspaceGallery() {
  const [index, setIndex] = useState(0);

  return (
    <>
      {photos.map(({ image, alt }, i) => (
        <Image
          key={image}
          src={`/images/workora/${image}.webp`}
          alt={alt}
          aria-hidden={i !== index}
          fill
          preload={i === 0}
          sizes="(min-width: 1360px) 1280px, 100vw"
          className={`object-cover object-[62%_49%] motion-safe:transition-opacity motion-safe:duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,24,19,.82),rgba(6,22,17,.54)_36%,rgba(8,21,15,.04)_76%),linear-gradient(0deg,rgba(8,18,12,.44),transparent_38%)] max-sm:bg-black/20" />
      <div className="absolute right-5 bottom-14 z-10 flex items-center gap-2 text-white sm:right-[5%] sm:bottom-21">
        <span
          className="mr-3 flex items-center gap-3 text-sm font-medium tabular-nums"
          aria-live="polite"
        >
          <span className="sr-only">ภาพที่</span>0{index + 1}
          <span className="flex w-14 overflow-hidden rounded-full bg-white/40 sm:w-20">
            {photos.map((photo, position) => (
              <span
                key={photo.image}
                className={`h-0.5 flex-1 ${index === position ? "bg-white" : ""}`}
              />
            ))}
          </span>
          <span className="sr-only">จาก</span>0{photos.length}
        </span>
        {[-1, 1].map((step) => (
          <IconButton
            color="inherit"
            key={step}
            type="button"
            aria-label={step < 0 ? "ภาพก่อนหน้า" : "ภาพถัดไป"}
            onClick={() =>
              setIndex(
                (current) => (current + step + photos.length) % photos.length,
              )
            }
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/70 bg-black/15 text-xl backdrop-blur-md transition-colors hover:bg-white hover:text-brand focus-visible:outline-white sm:size-11"
          >
            <Icon name="arrow" className={step < 0 ? "rotate-180" : ""} />
          </IconButton>
        ))}
      </div>
    </>
  );
}
