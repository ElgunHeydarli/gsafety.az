import React from "react";
import '../../styles/page_style/campaign.scss';
import { useNavigate, useParams } from "react-router-dom";
import { LangType } from "../../ui/ProductCard";
import { useRecoilValue } from "recoil";
import { SelectedLanguageState } from "../../context/Atom";
import { usePaths } from "../../context/Paths";
import { useSeo } from "../../hooks/useSeo";
import HeroCampaigns from "./uitils/HeroCampaigns";
import Content from "./uitils/Content";

const Campaigns: React.FC = () => {
  const { lang } = useParams<{ lang: LangType }>();
  const newLang = useRecoilValue(SelectedLanguageState);
  const navigate = useNavigate();
  const redirectPathByLanguage = usePaths();

  React.useEffect(() => {
    redirectPathByLanguage(newLang, lang, "campaign");
  }, [lang, newLang, navigate]);

  const { HelmetCustom } = useSeo("campaign");

  return (
    <div className="product-page">
      <HelmetCustom />
      <HeroCampaigns />
      <Content />
    </div>
  );
};

export default Campaigns;
