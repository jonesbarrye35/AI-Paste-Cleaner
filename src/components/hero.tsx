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
          Paste a draft from ChatGPT, Claude, or Gemini. AI Paste Cleaner takes off the Markdown, extra gaps, and
          stray symbols so you can send the words as they are.
        </p>
        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <Link to="/" hash="cleaner" className={buttonVariants({ size: "lg" })}>
            Clean My Text
          </Link>
          <p className="text-sm text-muted">Free. No account. Nothing to install.</p>
        </div>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          The draft stays in this browser. It is not uploaded or saved.
        </p>
      </div>
    </section>
  );
}
