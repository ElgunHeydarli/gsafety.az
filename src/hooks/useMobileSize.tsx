import React from "react";

export const useMobileSize = () => {

    const [isMobile, setIsMobile] = React.useState<boolean>(false);

    const handleResize = () => {
        if (window.innerWidth <= 968) {
            setIsMobile(true)
        } else {
            setIsMobile(false);
        }
    }

    React.useEffect(() => {
        handleResize();

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        }
    }, []);

    return { isMobile };
}