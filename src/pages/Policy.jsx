import { useParams } from "react-router";
import PageTitle from "../components/PageTitle";
import NotFound from "./NotFound";
import { POLICIES } from "../lib/policies";

export default function Policy() {
  const { slug } = useParams();
  if (!Object.hasOwn(POLICIES, slug)) return <NotFound />;
  const policy = POLICIES[slug];

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <PageTitle>{policy.title}</PageTitle>
      <ul className="list-disc space-y-3 pl-5 leading-relaxed marker:text-accent">
        {policy.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
