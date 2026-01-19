export default function Button({ children = "primary" }) {
  return <button className="button">{children}</button>;
}
