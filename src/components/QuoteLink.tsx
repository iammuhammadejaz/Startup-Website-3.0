"use client";

/** Jumps to the quote form with this product already chosen. */
export function QuoteLink({ product, children }: { product: string; children: React.ReactNode }) {
  return (
    <a href="#quote" onClick={() => window.dispatchEvent(new CustomEvent("quote-product", { detail: product }))}>
      {children}
    </a>
  );
}
