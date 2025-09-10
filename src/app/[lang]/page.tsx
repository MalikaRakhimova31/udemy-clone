import ExampleWidget from "@/features/example/ui/ExampleWidget";
import { getDictionary } from "@/shared/lib/get-dictionary";
import type { Locale } from "@/shared/config/i18n";
import Banner from "@/features/main/Banner";

export default async function Home({ params }: { params: { lang: Locale } }) {
  const dict = await getDictionary(params.lang);
  return (
    <main>
      <Banner />
    </main>
  );
}
