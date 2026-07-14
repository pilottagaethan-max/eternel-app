import Button from "@/components/Button";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-6 text-center">

      <Logo />

      <p className="mt-8 max-w-2xl text-xl leading-relaxed text-stone-600">
        Préserver les souvenirs de l'humanité.
        <br />
        Chaque vie mérite d'être racontée.
      </p>

      <div className="mt-12 flex gap-4">

        <Button>
          Commencer mon histoire
        </Button>

        <Button variant="secondary">
          Découvrir le projet
        </Button>

      </div>

    </main>
  );
} 