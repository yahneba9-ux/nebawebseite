import HomePageContent from '@/components/homepage-content';

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <main style={{ padding: 20 }}>
      <h1>Test: Locale = {locale}</h1>
      <p>Wenn du diese Seite siehst, funktioniert die Route /[locale].</p>
    </main>
  );
}