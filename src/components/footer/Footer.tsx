import React from 'react'
import '../../styles/component_style/footer.scss';
import FooterLogo from './uitils/FooterLogo';
import FooterSocial from './uitils/FooterSocial';
import FooterLink from './uitils/FooterLink';
import { useTranslates } from '../../hooks/useTranslations';

type Props = {
    specialMargin?: string;
}

const Footer: React.FC<Props> = ({ specialMargin }) => {

    const { translations } = useTranslates();    

    return (
        <footer className='footer-wrapper' 
        style={{ backgroundImage: "url('/bannerfooter.jpeg')", marginTop: specialMargin ? specialMargin : '' }}>
            <div className="footer">
                <div className="top-foot">
                    <section className="left-section">
                        <FooterLogo />
                        <p className="text-logo">{translations['footer_paragraph']}</p>
                        <FooterSocial />
                    </section>
                    <section className="right-section">
                        <FooterLink />
                    </section>
                </div>
                <div className="bottom-foot">
                    <p>© 2025 gsavety.az - All rights reserved</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer