import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold">VulnDesk</h1>
      <p className="text-muted-foreground">Vulnerability triage with an AI analyst.</p>
      <Button>Explore vulnerabilities</Button>
    </main>
  );
}
