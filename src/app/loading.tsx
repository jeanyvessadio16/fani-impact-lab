import { Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative min-h-[70vh] flex flex-col items-center justify-center bg-background px-6 py-20 text-center"
    >
      <div className="relative flex flex-col items-center gap-6 max-w-md mx-auto">
        <Badge variant="light" className="animate-pulse motion-reduce:animate-none">
          Chargement en cours...
        </Badge>

        <div className="relative flex items-center justify-center my-2">
          <div className="size-20 rounded-2xl bg-brand-blue-soft border border-blue-200 flex items-center justify-center shadow-xs">
            <Loader2 className="size-9 text-brand-blue animate-spin motion-reduce:animate-none stroke-[2.5]" />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-brand-blue tracking-tight">
            FANI <span className="text-brand-gold-text">IMPACT</span>{" "}
            <span className="text-brand-green">LAB</span>
          </h2>
          <p className="text-sm text-stone-700 font-medium">
            Préparation du contenu à fort impact en cours.
          </p>
        </div>

        <div className="w-full space-y-3 pt-4 opacity-75">
          <div className="h-3.5 bg-stone-200/80 rounded-full w-3/4 mx-auto animate-pulse motion-reduce:animate-none" />
          <div className="h-3 bg-stone-100 rounded-full w-1/2 mx-auto animate-pulse motion-reduce:animate-none" />
        </div>
      </div>
    </div>
  );
}
