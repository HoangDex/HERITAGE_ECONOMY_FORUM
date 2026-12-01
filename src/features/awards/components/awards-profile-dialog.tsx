"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { HefIcon } from "@/components/icons";
import { UiText } from "@/features/i18n/client";
import { cn } from "@/lib/utils";

export function AwardsProfileTrigger<Profile>({
  payload,
  name,
}: {
  payload: Profile;
  name: ReactNode;
}) {
  return (
    <Dialog.Trigger
      type="button"
      payload={payload}
      className="absolute inset-0 z-20 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0D4838]"
    >
      <span className="sr-only">
        <UiText>Xem chi tiết</UiText>
        {" · "}
        {name}
      </span>
    </Dialog.Trigger>
  );
}

interface AwardsProfileDialogProps {
  title: ReactNode;
  badge: ReactNode;
  imageUrl: string;
  imageAlt?: string;
  portrait?: boolean;
  children: ReactNode;
}

export function AwardsProfileDialog({
  title,
  badge,
  imageUrl,
  imageAlt = "",
  portrait = false,
  children,
}: AwardsProfileDialogProps) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-[60] bg-[#041D16]/65 backdrop-blur-xs" />
      <Dialog.Viewport className="fixed inset-0 z-[60] flex flex-col items-center overflow-y-auto overscroll-contain p-4 sm:p-8">
        <Dialog.Popup
          aria-modal="true"
          className="relative my-auto w-full max-w-2xl shrink-0 overflow-hidden rounded-2xl border border-[#C29B57]/50 bg-[#FDFBF7] text-[#132A24] shadow-2xl outline-none"
        >
          <Dialog.Close className="absolute top-3 right-3 z-10 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#dfd7c8] bg-white px-3 text-sm font-semibold text-[#0D4838] shadow-xs hover:bg-[#F5EFE5] focus-visible:outline-2 focus-visible:outline-[#0D4838]">
            <HefIcon name="X" size="xs" aria-hidden="true" />
            <UiText>Đóng</UiText>
          </Dialog.Close>
          <div className={cn("grid", portrait && "sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]")}>
            <div
              className={cn(
                "relative overflow-hidden bg-[#EAE5D9]",
                portrait ? "aspect-16/10 sm:aspect-auto sm:min-h-72" : "aspect-2/1"
              )}
            >
              <Image
                src={imageUrl}
                alt={imageAlt}
                fill
                sizes={
                  portrait ? "(min-width: 640px) 270px, 100vw" : "(min-width: 768px) 672px, 100vw"
                }
                unoptimized={!imageUrl.startsWith("/")}
                className={cn("object-cover", portrait && "object-[center_30%]")}
              />
            </div>
            <div className={cn("min-w-0 space-y-4 p-5 sm:p-7", portrait && "sm:pt-14")}>
              <div className="space-y-2">
                <span className="inline-flex rounded-full bg-[#0D4838]/10 px-2.5 py-1 text-xs font-semibold text-[#0D4838]">
                  {badge}
                </span>
                <Dialog.Title className="text-xl leading-snug font-bold wrap-break-word text-[#0D4838] sm:text-2xl">
                  {title}
                </Dialog.Title>
              </div>
              {children}
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Viewport>
    </Dialog.Portal>
  );
}
