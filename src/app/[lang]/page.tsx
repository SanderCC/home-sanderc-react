import PageView from "@/views";
import { PREFIXED_LANGS, type Lang } from "@/i18n/routes";
import { pageMetadata } from "@/lib/seo";

interface Props {
    params: { lang: Lang };
}

export const dynamicParams = false;
export const generateStaticParams = () => PREFIXED_LANGS.map((lang) => ({ lang }));
export const generateMetadata = ({ params }: Props) => pageMetadata("home", params.lang);

export default function Page({ params }: Props) {
    return <PageView page="home" lang={params.lang} />;
}
