/** Enabled chat and image models with their prices in credits. @returns {Promise<{enabled:boolean,billingMode:string,items:AiModel[]}>} */
export function listAiModels(): Promise<{
    enabled: boolean;
    billingMode: string;
    items: AiModel[];
}>;
/** React Query wrapper for listAiModels. @param {{enabled?:boolean}} [options] */
export function useAiModels(options?: {
    enabled?: boolean;
}): import("@tanstack/react-query").UseQueryResult<{
    enabled: boolean;
    billingMode: string;
    items: AiModel[];
}, Error>;
/**
 * One chat answer. The owner's system prompt is applied server-side; send only user/assistant turns.
 * @param {{model:string,messages:AiMessage[],maxTokens?:number,temperature?:number}} input
 * @returns {Promise<{text:string,usage?:object,callId?:string}>}
 */
export function sendMessage({ model, messages, maxTokens, temperature }: {
    model: string;
    messages: AiMessage[];
    maxTokens?: number;
    temperature?: number;
}): Promise<{
    text: string;
    usage?: object;
    callId?: string;
}>;
/**
 * Streamed chat answer; yields text deltas as they arrive.
 * @param {{model:string,messages:AiMessage[],maxTokens?:number,temperature?:number}} input
 * @returns {AsyncGenerator<string>}
 */
export function streamMessage({ model, messages, maxTokens, temperature }: {
    model: string;
    messages: AiMessage[];
    maxTokens?: number;
    temperature?: number;
}): AsyncGenerator<string>;
/**
 * Generate images. They are stored as platform assets: render `images[i].url` directly in an <img>.
 * @param {{model:string,prompt:string,n?:number,size?:'1024x1024'|'1024x1536'|'1536x1024'|'auto',quality?:'low'|'medium'|'high'|'auto'}} input
 * @returns {Promise<{images:AiImage[],callId?:string}>}
 */
export function generateImage({ model, prompt, n, size, quality }: {
    model: string;
    prompt: string;
    n?: number;
    size?: "1024x1024" | "1024x1536" | "1536x1024" | "auto";
    quality?: "low" | "medium" | "high" | "auto";
}): Promise<{
    images: AiImage[];
    callId?: string;
}>;
export type AiMessage = {
    role: "user" | "assistant";
    content: string;
};
export type AiModel = {
    id: string;
    displayName: string;
    kind?: "image";
    priced: boolean;
    pricePerImage?: {
        unit: string;
        amount: number;
    };
    pricePerMillion?: {
        unit: string;
        input?: number;
        output?: number;
    };
};
export type AiImage = {
    url: string;
    permalink: string;
    mimeType: string;
};
