import { AssociatedDataCategories, LoadingStatus, Lookups, Tools } from "./enums";
 
export interface Tool {
    id: string;
    url: string;
    label: string;
    permissions: string[];
    hasPermission: boolean;
    tools?: Tool[];
}

export interface LookupField {
    key: number | string;
    value: number | string;
    text: string;
    default?: boolean;
}

export interface OwnersLookupField extends LookupField {
    sponsored?: boolean;
}

export interface FieldDependency {
    field: string;
    values: unknown[];
    shouldClear: boolean;
    shouldHide: boolean;
}

 

export interface IDocScorePermissions {
    associatedData: boolean;
}

export interface IVersionInfo {
    ui: string;
    api: string;
}

export interface IAppStore {
    timeout: number;
    status: LoadingStatus;
    permissions: string[];
    tools: Tool[]; 
    docScorePermissions: IDocScorePermissions;
    version: IVersionInfo;

    init: () => void;
    pause: () => void;
    restart: () => void;

    hasPermissions: (tool: Tools) => boolean;
    checkPermission: (permission: string) => boolean;
    getTool: (tool: Tools) => Tool | undefined;
}

export interface IConfigurationStore {
    dictionaries: { [key: string]: (LookupField | string)[] };

  

    load: (lookups: Lookups[]) => void;
    loadAssociatedLookups: () => void;
    loadSubscoreDataLookups: () => void;
    stop: () => void;

    agents: LookupField[];
    country: LookupField[];
    currencies: LookupField[];
    industry: LookupField[];
    lawFirms: string[];
    owners: OwnersLookupField[];
    transactionPurpose: LookupField[];
    baseRate: LookupField[];
    lien: LookupField[];
    subscribers: LookupField[];
    templates: LookupField[];
    timingOptions: LookupField[];
    alertOptions: LookupField[];
    tagsOptions: LookupField[];
    documentTypes: LookupField[];
    governingLaws: LookupField[];
} 
export type AlphaStreamFilesEntityType = "LFI" | "CS" | undefined;

 
