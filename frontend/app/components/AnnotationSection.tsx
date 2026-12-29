import { Annotation } from "@/lib/types";

export function AnnotationSection({ items }: { items: Annotation[] }) {
  return (
    <section>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <h2>{item.name}</h2>
            <p>ID: {item.id}</p>
            <p>Status: {item.status}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
