import { Button } from "@/components/ui/button";

export default function StaleNotice({ retry, fetching = false }: { retry: () => void; fetching?: boolean }) {
  return (
    <div role="status" className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
      <span>Os dados apresentados podem estar desatualizados. Confirma os preços e a disponibilidade.</span>
      <Button variant="outline" className="min-h-11" disabled={fetching} onClick={retry}>
        {fetching ? "A atualizar..." : "Tentar novamente"}
      </Button>
    </div>
  );
}
