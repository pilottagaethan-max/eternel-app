type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const baseClasses =
    "rounded-xl px-8 py-4 text-base font-medium transition-all duration-200";

  const variants = {
    primary:
      "bg-stone-900 text-white hover:bg-stone-700",
    secondary:
      "border border-stone-300 bg-white text-stone-900 hover:bg-stone-100",
  };

  return (
    <button className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </button>
  );
}
<div className="mt-12 flex gap-4">

  <Button>
    Commencer mon histoire
  </Button>

  <Button variant="secondary">
    Découvrir le projet
  </Button>

</div>