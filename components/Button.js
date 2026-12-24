import Link from "next/link";

// Ek hi button, teen styles: "primary" (bronze), "outline" aur "light" (dark background ke liye)
const styles = {
  primary: "bg-primary text-white hover:bg-charcoal",
  outline: "border border-charcoal text-charcoal hover:bg-charcoal hover:text-warm-ivory",
  light: "border border-warm-ivory text-warm-ivory hover:bg-warm-ivory hover:text-charcoal",
};

export default function Button({ href, variant = "primary", className = "", children, ...props }) {
  const classes = `inline-flex items-center justify-center whitespace-nowrap px-6 py-3 rounded font-body text-label-lg font-bold uppercase tracking-widest transition-colors duration-200 ${styles[variant]} ${className}`;

  // href diya hai to link banega, warna normal button
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
