import { useEffect } from "react";
import { useLocation } from "react-router";

const ScrollToTop = (props: any) => {
    const location = useLocation();
    useEffect(() => {
        if (!location.pathname?.startsWith("/dashboard")) {
            if (!location.hash) {
                window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
            }
        }
    }, [location]);

    return <>{props.children}</>
};

export default ScrollToTop;