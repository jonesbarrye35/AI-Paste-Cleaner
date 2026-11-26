import { Link } from "@tanstack/react-router";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="hero-wash">
      <div className="mx-auto w-full max-w-6xl px-4 pt-6 pb-4 md:pt-8 md:pb-5">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance">
          Stop Cleaning Up After AI.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-pretty text-muted md:text-lg">
          ChatGPT, Claude, and Gemini can write your content. We make it ready to use. Remove Markdown,
          unwanted symbols, and messy spacing in seconds.
        </p>
        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Link to="/" hash="cleaner" className={buttonVariants({ size: "lg" })}>
            Clean My Text
          </Link>
          <p className="text-sm text-muted">100% Free • No Sign-Up • No Downloads</p>
        </div>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Your text stays in your browser. We don't upload or store your content.
        </p>
      </div>
    </section>
  );
}
