import React from "react";
import { useMatch } from "react-router-dom";
import { Paths } from "../../../context/Paths";
import { useRecoilValue } from "recoil";
import { SelectedLanguageState } from "../../../context/Atom";
import useGetRequest from "../../../api/customRequest";
import { SnippetsInterface } from "../../../api/types";

const Snippets: React.FC = () => {
  const { innerData: homeFeature } = useGetRequest<SnippetsInterface[]>(
    "home-featured-boxes",
    "featured_box_data_key"
  );
  const { innerData: aboutFeature } = useGetRequest<SnippetsInterface[]>(
    "about-featured-boxes",
    "about_box_data_key"
  );

  const lang = useRecoilValue(SelectedLanguageState);
  const locationUnical = useMatch(
    Paths.about[lang as keyof typeof Paths.about]
  );
  if (!homeFeature?.length && !aboutFeature?.length) {
    return null;
  }

  return (
    <section className="snippet-wrapper">
      <div className="snippets">
        {locationUnical
          ? homeFeature?.map((data: SnippetsInterface) => (
              <div key={data?.id} className="snippet-item">
                <div className="logo">
                  <img src={data?.image} alt="" />
                </div>
                <h3 style={{ color: "#D4D4D4" }}>{data?.title}</h3>
              </div>
            ))
          : aboutFeature?.map((data: SnippetsInterface) => (
              <div key={data?.id} className="snippet-item">
                <div className="logo">
                  <img src={data?.image} alt="" />
                </div>
                <h3>{data?.title}</h3>
              </div>
            ))}
      </div>
    </section>
  );
};

export default Snippets;
