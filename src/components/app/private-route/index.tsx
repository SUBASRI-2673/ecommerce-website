import { FC, useEffect } from "react";

import { observer } from "mobx-react";
import { useNavigate } from "react-router-dom";
import { resolve } from "../../../utils/container";

import Spinner from  "components/common/spinner";

import { LoadingStatus } from "store/enums"
import { IAppStore } from "store/interfaces";
import { AppStoreType } from "store/types";

import { PrivateRouteProps } from "./types";

const PrivateRoute: FC<PrivateRouteProps> = ({ children, tool }) => {
    const navigate = useNavigate();
    const store = resolve<IAppStore>(AppStoreType);

    useEffect(() => {
        if (store.status === LoadingStatus.Loaded && !store.hasPermissions(tool)) {
            navigate("/", {
                replace: true
            });
        }
    }, [store, navigate, tool]);

    return store.status !== LoadingStatus.Loaded ? <Spinner color="#2185d0" size="75px" /> : children;
};

export default observer(PrivateRoute);
