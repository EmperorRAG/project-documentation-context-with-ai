export interface ExampleType {
    id: string;
    name: string;
    description?: string;
}

export type Response<T> = {
    success: boolean;
    data?: T;
    error?: string;
};

export interface Resource {
    id: string;
    createdAt: Date;
    updatedAt: Date;
}