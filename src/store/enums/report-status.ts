export enum ReportStatus {
    Publish = "publish",
    Unpublish = "unpublish",
    Published = "published",
    Unpublished = "unpublished",
    PublishFailed = "publish_failed",
    UnpublishFailed = "unpublish_failed",
    All = "all"
}

export enum SortOption {
    modify_date = "modify_date",
    research_date = "research_date"
}

export enum AsStatus {
    All = "All",
    PENDING = "PENDING",
    SUBMITTED = "SUBMITTED",
    RECEIVED = "RECEIVED",
    PROCESSED = "PROCESSED",

    FAILED = "FAILED",
    REJECTED = "REJECTED",
    NEW = "NEW"
}

export enum DaagStatus {
    All = "All",
    APPROVED = 1,
    UNAPPROVED = 0
}
