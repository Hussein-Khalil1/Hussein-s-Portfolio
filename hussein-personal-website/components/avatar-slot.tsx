export function AvatarSlot({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex aspect-[4/5] w-full items-center justify-center rounded-t-full bg-[#EFEFEC] text-sm text-zinc-500 ${className}`}
    >
      Avatar cut-out (no background)
    </div>
  );
}
