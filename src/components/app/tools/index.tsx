import { FC } from "react";

import { observer } from "mobx-react";
import { Link } from "react-router-dom";
import { resolve } from "utils/container";

import { IAppStore } from "store/interfaces";
import { AppStoreType } from "store/types";

import "./styles.scss";

const Tools: FC = () => {
    const store = resolve<IAppStore>(AppStoreType);
    const { ui, api } = store.version;

    return (
        <div className="ui container app-tools__container">
            <div className="app-tools">
                {store.tools.map(tool => (
                    <div key={tool.id}>
                        {tool.hasPermission && (
                            <>
                                <Link key={tool.id} className="app-tools__tool" to={tool.url}>
                                    {tool.label}
                                </Link>
                            </>
                        )}
                    </div>
                ))}
            </div>
            <div className="app-tools__footer">
                <span className="version-info">
                    ui: {ui}, api: {api}
                </span>
            </div>
        </div>
    );
};

export default observer(Tools);
