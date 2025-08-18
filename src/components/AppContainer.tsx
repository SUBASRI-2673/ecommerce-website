// import { useEffect } from "react";

// import { useLocation } from "react-router-dom";

// import { sendMessage } from "../utils/message.utils";

function AppContainer({ children }) {
    // const { pathname } = useLocation();

    // useEffect(() => {
    //     sendMessage("ROUTE_CHANGE", pathname);
    // }, [pathname]);

    return children;
}

export default AppContainer;