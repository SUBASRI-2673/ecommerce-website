import React from "react";

import { Tools } from "store/enums";

export interface PrivateRouteProps {
    tool: Tools;
    children: React.ReactElement;
}
