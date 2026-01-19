import HomePageContent from '@/components/homepage-content';

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <HomePageContent locale={locale} />;
}