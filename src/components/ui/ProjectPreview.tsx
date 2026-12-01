"use client";

import { motion } from "framer-motion";
import {
  AudioLines,
  Film,
  Heart,
  Languages,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Tag,
} from "lucide-react";
import { useState } from "react";

interface ProjectPreviewProps {
  type: "cosmetics-ecommerce" | "video-dubbing";
}

export function ProjectPreview({ type }: ProjectPreviewProps) {
  if (type === "cosmetics-ecommerce") {
    return <CosmeticsEcommercePreview />;
  }
  return <VideoDubbingPreview />;
}

function CosmeticsEcommercePreview() {
  const [view, setView] = useState<"storefront" | "admin">("storefront");

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-border bg-bg p-3 sm:p-4 flex flex-col justify-between select-none">
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-border pb-2.5 mb-3">
        <div className="flex items-center gap-1.5">
          <ShoppingBag className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[10px] text-text-muted">
            mern://cosmetics-store
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-border bg-bg-elevated p-0.5">
          {(["storefront", "admin"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setView(tab);
              }}
              className={`px-2 py-0.5 rounded-full font-mono text-[10px] capitalize transition-colors ${
                view === tab
                  ? "bg-accent text-accent-foreground font-semibold"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {view === "storefront" ? (
        <div className="space-y-2.5 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between rounded-lg border border-border bg-bg-elevated px-2.5 py-2 text-[11px]">
            <span className="text-text-muted flex items-center gap-1.5">
              <SlidersHorizontal className="h-3 w-3 text-accent" />
              Filter: Serum · SPF · Matte
            </span>
            <span className="font-mono text-[10px] text-accent">
              Wishlist (2)
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "Hydra Glow Serum", tag: "In Cart · 1", price: "₹899" },
              { name: "Velvet Lip Tint", tag: "Saved", price: "₹549" },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-lg border border-border bg-bg-elevated p-2.5"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-medium text-text text-[11px] truncate">
                    {item.name}
                  </span>
                  <Heart className="h-3 w-3 shrink-0 text-accent" />
                </div>
                <div className="mt-1 font-mono text-[10px] text-text-muted">
                  {item.price}
                </div>
                <span className="mt-2 inline-block rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[9px] text-accent">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-bg-subtle px-2.5 py-1.5 font-mono text-[10px] text-text-muted flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5">
              <PackageCheck className="h-3 w-3 text-accent" />
              Order Tracking Active
            </span>
            <span className="text-accent">JWT Protected</span>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 flex-1 flex flex-col justify-between">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            <div className="min-w-0 rounded-lg border border-border bg-bg-elevated p-2">
              <div className="font-mono text-[9px] uppercase text-text-subtle truncate">
                Inventory
              </div>
              <div className="mt-1 text-xs font-semibold text-text truncate">
                SKU Synced
              </div>
            </div>
            <div className="min-w-0 rounded-lg border border-border bg-bg-elevated p-2">
              <div className="font-mono text-[9px] uppercase text-text-subtle truncate">
                Coupons
              </div>
              <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-accent truncate">
                <Tag className="h-3 w-3 shrink-0" /> GLOW20
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1 min-w-0 rounded-lg border border-border bg-bg-elevated p-2">
              <div className="font-mono text-[9px] uppercase text-text-subtle truncate">
                Access
              </div>
              <div className="mt-1 flex items-center gap-1 text-xs font-semibold text-text truncate">
                <ShieldCheck className="h-3 w-3 shrink-0 text-accent" /> RBAC
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            {[
              { label: "Banner & Coupon Rules", state: "Audit Logged" },
              { label: "Orders & Reports Export", state: "Live MongoDB" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg border border-border bg-bg-elevated px-2.5 py-2 text-[11px]"
              >
                <span className="text-text truncate">{row.label}</span>
                <span className="font-mono text-[10px] text-accent shrink-0">
                  {row.state}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-bg-subtle px-2.5 py-1.5 font-mono text-[10px] text-text-muted flex items-center justify-between">
            <span>Session & Recovery</span>
            <span className="text-accent">Admin Dashboard</span>
          </div>
        </div>
      )}
    </div>
  );
}

function VideoDubbingPreview() {
  const [tab, setTab] = useState<"pipeline" | "playback">("pipeline");

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-border bg-bg p-3 sm:p-4 flex flex-col justify-between select-none">
      {/* Window Header */}
      <div className="flex items-center justify-between border-b border-border pb-2.5 mb-3">
        <div className="flex items-center gap-1.5">
          <Film className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-[10px] text-text-muted">
            bullmq://hi-to-en-dub
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-border bg-bg-elevated p-0.5">
          {(["pipeline", "playback"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setTab(item);
              }}
              className={`px-2 py-0.5 rounded-full font-mono text-[10px] capitalize transition-colors ${
                tab === item
                  ? "bg-accent text-accent-foreground font-semibold"
                  : "text-text-muted hover:text-text"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {tab === "pipeline" ? (
        <div className="space-y-2.5 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between rounded-lg border border-border bg-bg-elevated px-2.5 py-2">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="font-medium text-text text-[11px]">
                Redis + BullMQ Worker
              </span>
            </div>
            <span className="font-mono text-[10px] text-accent">
              Socket.IO 84%
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { stage: "01 · Whisper", detail: "Hindi ASR" },
              { stage: "02 · Translate", detail: "Contextual EN" },
              { stage: "03 · TTS Voice", detail: "Neural Audio" },
              { stage: "04 · FFmpeg", detail: "Video Muxing" },
            ].map((step) => (
              <div
                key={step.stage}
                className="rounded-lg border border-border bg-bg-elevated px-2.5 py-2"
              >
                <div className="font-mono text-[10px] text-accent">
                  {step.stage}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-text">
                  {step.detail}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-bg-subtle px-2.5 py-1.5 font-mono text-[10px] text-text-muted flex items-center justify-between">
            <span>Rate Limit + Validation</span>
            <span className="text-accent">Pluggable AI</span>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 flex-1 flex flex-col justify-between">
          <div className="rounded-lg border border-border bg-bg-elevated p-3">
            <div className="flex items-center justify-between font-mono text-[10px] text-text-muted mb-2">
              <span className="inline-flex items-center gap-1">
                <Languages className="h-3 w-3 text-accent" />
                HI → EN Sync
              </span>
              <span>00:42 / 01:18</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-bg-subtle overflow-hidden">
              <motion.div
                initial={{ width: "54%" }}
                animate={{ width: "62%" }}
                transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
                className="h-full rounded-full bg-accent"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="rounded-lg border border-border bg-bg-elevated px-3 py-2 text-[11px] text-text-muted">
              <span className="font-mono text-[9px] uppercase text-text-subtle block mb-0.5">
                Original (Hindi)
              </span>
              &ldquo;Aaj hum asynchronous job queues ke baare me seekhenge.&rdquo;
            </div>
            <div className="rounded-lg border border-accent/25 bg-accent-soft px-3 py-2 text-[11px] text-text">
              <span className="font-mono text-[9px] uppercase text-accent flex items-center gap-1 mb-0.5">
                <Sparkles className="h-2.5 w-2.5" /> Dubbed (English)
              </span>
              &ldquo;Today we will learn about asynchronous job queues.&rdquo;
            </div>
          </div>

          <div className="rounded-lg border border-border bg-bg-subtle px-2.5 py-1.5 font-mono text-[10px] text-text-muted flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5">
              <AudioLines className="h-3 w-3 text-accent" />
              Subtitle-Synced Playback
            </span>
            <span className="text-accent">Ready</span>
          </div>
        </div>
      )}
    </div>
  );
}
