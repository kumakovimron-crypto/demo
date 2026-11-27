import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function Empty({ text }: { text: string }) {
  return (
    <div className="rounded-3xl border border-border bg-card p-16 text-center">
      <p className="text-lg text-muted-foreground">{text}</p>
      <Button asChild variant="hero" size="xl" className="mt-6"><Link to="/catalog">Перейти в каталог</Link></Button>
    </div>
  );
}
