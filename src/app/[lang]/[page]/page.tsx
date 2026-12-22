import PageView from "@/views";
import { PREFIXED_LANGS, type Lang } from "@/i18n/routes";
import { PAGES, pageMetadata, type PageSlug } from "@/lib/seo";

interface Props {
    params: { lang: Lang; page: PageSlug };
}

export const dynamicParams = false;
export const generateStaticParams = () => PREFIXED_LANGS.flatMap((lang) => PAGES.map((page) => ({ lang, page })));
export const generateMetadata = ({ params }: Props) => pageMetadata(params.page, params.lang);

export default function Page({ params }: Props) {
    return <PageView page={params.page} lang={params.lang} />;
}
