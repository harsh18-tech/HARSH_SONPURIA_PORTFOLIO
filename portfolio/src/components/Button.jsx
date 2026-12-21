import { useMagnetic } from "../hooks/useMagnetic";

export default function Button({ href, variant = "primary", children, external, ...rest }) {
  const ref = useMagnetic();
  const ext = external ? { target: "_blank", rel: "noreferrer noopener" } : {};
  return (
    <a ref={ref} href={href} className={`button button-${variant}`} {...ext} {...rest}>
      {children}
    </a>
  );
}
