export interface Result {
    limit: number;
    skip:  number;
    total: number;
    users: Suggestion[];
}

export interface Suggestion {
    id: string;
    firstName: string;
}