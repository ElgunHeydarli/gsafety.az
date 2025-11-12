import React from "react";
import useGetRequest from "../api/customRequest";
import { Seo } from "../api/types";
import { Helmet } from "react-helmet-async";

export const useSeo = (seoKey: string) => {
    const { innerData, dataLoading } = useGetRequest<Seo[]>("seo", "all_seo_data_key");
    const [seo, setSeo] = React.useState<Seo>();

    React.useEffect(() => {
        if (!innerData?.length) return;

        const foundSeo = innerData.find((item: Seo) => item.key === seoKey);
        if (foundSeo) setSeo(foundSeo);
    }, [innerData, seoKey]);

    const HelmetCustom: React.FC = () => {
        return (
            seo && (
                <Helmet>
                    <title>{seo.meta_title}</title>
                    <meta name="title" content={seo.meta_title} />
                    <meta name="description" content={seo.meta_description} />
                </Helmet>
            )
        )
    }

    return { seo, dataLoading, HelmetCustom };
};
