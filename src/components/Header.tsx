import { Heart } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full bg-sage-50/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl items-center justify-between p-4 px-6 md:p-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sage-400 text-white shadow-lg shadow-sage-200">
            <Heart size={20} fill="currentColor" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-sage-900">VibeCare</h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-sage-400">Teman Curhat Digital</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
          </span>
          <span className="text-[11px] font-medium text-sage-500">Selalu Ada</span>
        </div>
      </div>
    </header>
  );
}
