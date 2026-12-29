// A business fact from lib/site.ts. While it is still a [placeholder] it shows in the placeholder style.
export default function Fact({ v }: { v: string }) {
  return v.startsWith("[") ? <span className="tbd">{v}</span> : <>{v}</>;
}
