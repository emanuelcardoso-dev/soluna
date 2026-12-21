import { Header } from "./components/Header";

import { entries, people } from "./src/data/mock";

export default function Home() {
  return (
    <><main className="px-4 py-6">
      <Header />
    </main>
    <p className="mt-6">
        {people.length} people, {entries.length} plan entries
    </p></>
  );
}