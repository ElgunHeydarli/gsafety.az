import React from 'react';
import { Link } from 'react-router-dom';
import {
  FooterLinks,
  FooterLinkType,
  useHeaderLink,
} from '../../../hooks/useHeaderLink';

const FooterLink: React.FC = () => {
  const { FooterLinkData } = useHeaderLink();

  return FooterLinkData?.map((data: FooterLinkType) => {
    if (data?.mainTitle === 'Contacts') {
      return (
        <section key={data?.id} className="footer-links">
          <h2>{data?.mainTitle}</h2>
          <div className="links" style={{ gap: '14px' }}>
            {data?.links?.map((links: FooterLinks) => (
              <Link className="link-contact" to={links?.to || ''} key={links?.id}>
                <img src={links?.icon} alt={links?.icon} />
                <p>{links?.title}</p>
              </Link>
            ))}
          </div>
        </section>
      );
    } else {
      return (
        <section key={data?.id} className="footer-links">
          <h2>{data?.mainTitle}</h2>
          <div className="links">
            {data?.links?.map((links: FooterLinks) => (
              <Link className="link" to={links?.to || ''} key={links?.id}>
                {links?.title}
              </Link>
            ))}
          </div>
        </section>
      );
    }
  });
};

export default FooterLink;
