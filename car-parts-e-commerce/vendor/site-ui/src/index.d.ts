/** @param {{amount:number|string,currency?:string,className?:string}} props */
export function Price({ amount, currency, className }: {
    amount: number | string;
    currency?: string;
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/** @typedef {{_id?:string,title?:string,price?:number|string,currency?:string,image?:string,images?:string[]}} ProductLike Product rows from the ecommerce plugin satisfy this; extra fields are allowed. */
/** @typedef {{title?:string,price?:number|string,unitPrice?:number|string,quantity?:number|string,lineTotal?:number|string,currency?:string}} CartLineLike Cart lines from the cart context satisfy this. */
/** @param {{product:ProductLike&Record<string,unknown>,onSelect?:(product:ProductLike&Record<string,unknown>)=>void,actionLabel?:string}} props */
export function ProductCard({ product, onSelect, actionLabel }: {
    product: ProductLike & Record<string, unknown>;
    onSelect?: (product: ProductLike & Record<string, unknown>) => void;
    actionLabel?: string;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{value:number,onChange:(value:number)=>void,min?:number,max?:number,disabled?:boolean}} props */
export function QuantitySelector({ value, onChange, min, max, disabled }: {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    disabled?: boolean;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Adds a product to the cart. A cart error (including `CartUnavailableError`) is
 * shown under the button instead of being swallowed, so a dead cart is visible.
 * @param {{productId:string,quantity?:number,label?:string,addedLabel?:string,onAdded?:()=>void,className?:string,disabled?:boolean}} props
 */
export function AddToCartButton({ productId, quantity, label, addedLabel, onAdded, className, disabled }: {
    productId: string;
    quantity?: number;
    label?: string;
    addedLabel?: string;
    onAdded?: () => void;
    className?: string;
    disabled?: boolean;
}): import("react/jsx-runtime").JSX.Element;
/** Number of items in the cart, for a header badge.
 * @param {{className?:string}} props
 */
export function CartCount({ className }: {
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{line:CartLineLike&Record<string,unknown>,onQuantityChange?:(value:number)=>void,onRemove?:()=>void}} props */
export function CartLine({ line, onQuantityChange, onRemove }: {
    line: CartLineLike & Record<string, unknown>;
    onQuantityChange?: (value: number) => void;
    onRemove?: () => void;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{status:string}} props */
export function OrderStatus({ status }: {
    status: string;
}): import("react/jsx-runtime").JSX.Element;
/** Marks a sandbox / demo payment so test charges are never mistaken for real ones. @param {{className?:string}} props */
export function SandboxBadge({ className }: {
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Presentational result of a payment return. Feed it `useOrderPaymentResult()`
 * from '@/api/plugins/ecommerce'.
 * @param {{state:'checking'|'paid'|'pending'|'cancelled'|'failed',message?:string,sandbox?:boolean,onRetry?:()=>void,children?:React.ReactNode}} props
 */
export function PaymentResult({ state, message, sandbox, onRetry, children }: {
    state: "checking" | "paid" | "pending" | "cancelled" | "failed";
    message?: string;
    sandbox?: boolean;
    onRetry?: () => void;
    children?: React.ReactNode;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{title?:string,description?:string,action?:React.ReactNode}} props */
export function EmptyState({ title, description, action }: {
    title?: string;
    description?: string;
    action?: React.ReactNode;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{message?:string,onRetry?:()=>void}} props */
export function ErrorState({ message, onRetry }: {
    message?: string;
    onRetry?: () => void;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{count?:number,className?:string}} props */
export function Skeletons({ count, className }: {
    count?: number;
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/** @param {{children:React.ReactNode,className?:string}} props */
export function RTL({ children, className }: {
    children: React.ReactNode;
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/** Setup guidance is visible only in the authenticated Studio development iframe.
 * @param {{children: React.ReactNode}} props
 */
export function OwnerSetupHint({ children }: {
    children: React.ReactNode;
}): import("react/jsx-runtime").JSX.Element;
/** An empty visitor list contributes no section to the public page.
 * @param {{items: readonly unknown[], setupHint?: React.ReactNode, children: React.ReactNode | ((items: readonly unknown[]) => React.ReactNode)} & Omit<React.ComponentPropsWithoutRef<"section">, "children">} props
 */
export function VisitorListSection({ items, setupHint, children, ...props }: {
    items: readonly unknown[];
    setupHint?: React.ReactNode;
    children: React.ReactNode | ((items: readonly unknown[]) => React.ReactNode);
} & Omit<React.ComponentPropsWithoutRef<"section">, "children">): import("react/jsx-runtime").JSX.Element;
/**
 * Sign-in dialog: phone → one-time code, with an optional password mode. It
 * calls no API itself; pass the auth plugin functions:
 * `onRequestOtp={requestOtp} onVerifyOtp={verifyOtp} onPasswordLogin={loginWithPassword}`.
 * Throwing from a callback shows its `message` in the dialog.
 * @param {{open:boolean,onOpenChange:(open:boolean)=>void,onRequestOtp:(phone:string)=>Promise<unknown>,onVerifyOtp:(phone:string,code:string)=>Promise<unknown>,onPasswordLogin?:(phone:string,password:string)=>Promise<unknown>,onSuccess?:(result:unknown)=>void,resendSeconds?:number,labels?:Partial<typeof AUTH_LABELS>}} props
 */
export function AuthDialog({ open, onOpenChange, onRequestOtp, onVerifyOtp, onPasswordLogin, onSuccess, resendSeconds, labels }: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onRequestOtp: (phone: string) => Promise<unknown>;
    onVerifyOtp: (phone: string, code: string) => Promise<unknown>;
    onPasswordLogin?: (phone: string, password: string) => Promise<unknown>;
    onSuccess?: (result: unknown) => void;
    resendSeconds?: number;
    labels?: Partial<typeof AUTH_LABELS>;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Star rating, read-only or interactive (`onChange` makes it a radio group).
 * @param {{value?:number,onChange?:(value:number)=>void,max?:number,label?:string,className?:string}} props
 */
export function StarRating({ value, onChange, max, label, className }: {
    value?: number;
    onChange?: (value: number) => void;
    max?: number;
    label?: string;
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Approved reviews with an optional summary header. Rows follow the reviews
 * plugin (`rating`, `title`, `comment`/`body`, `authorName`/`name`, `created_at`).
 * @param {{reviews:ReadonlyArray<Record<string,unknown>>,summary?:{count?:number,averageRating?:number},emptyText?:string,className?:string}} props
 */
export function ReviewList({ reviews, summary, emptyText, className }: {
    reviews: ReadonlyArray<Record<string, unknown>>;
    summary?: {
        count?: number;
        averageRating?: number;
    };
    emptyText?: string;
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Review submission form. `onSubmit({ rating, title, comment })` should call the
 * reviews client; a thrown error is shown under the form.
 * @param {{onSubmit:(values:{rating:number,title:string,comment:string})=>Promise<unknown>,onSubmitted?:()=>void,submitLabel?:string,successMessage?:string}} props
 */
export function ReviewForm({ onSubmit, onSubmitted, submitLabel, successMessage }: {
    onSubmit: (values: {
        rating: number;
        title: string;
        comment: string;
    }) => Promise<unknown>;
    onSubmitted?: () => void;
    submitLabel?: string;
    successMessage?: string;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Contact form. `onSubmit(values)` should call the forms client; thrown field
 * errors (`error.details`) are shown beside their fields.
 * @param {{onSubmit:(values:Record<string,string>)=>Promise<unknown>,fields?:ReadonlyArray<{name:string,label:string,type?:string,required?:boolean}>,submitLabel?:string,successMessage?:string}} props
 */
export function ContactForm({ onSubmit, fields, submitLabel, successMessage }: {
    onSubmit: (values: Record<string, string>) => Promise<unknown>;
    fields?: ReadonlyArray<{
        name: string;
        label: string;
        type?: string;
        required?: boolean;
    }>;
    submitLabel?: string;
    successMessage?: string;
}): import("react/jsx-runtime").JSX.Element;
/**
 * A customer's orders as a list. Order rows follow the ecommerce plugin
 * (`orderNumber`/`_id`, `status`, `total`, `currency`, `created_at`, `items`).
 * @param {{orders:ReadonlyArray<Record<string,unknown>>,onSelect?:(order:Record<string,unknown>)=>void,emptyText?:string}} props
 */
export function OrderHistory({ orders, onSelect, emptyText }: {
    orders: ReadonlyArray<Record<string, unknown>>;
    onSelect?: (order: Record<string, unknown>) => void;
    emptyText?: string;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Search input that reports the query after a pause (and on Enter). It does not
 * fire on mount; clearing the box reports an empty query.
 * @param {{value?:string,defaultValue?:string,onSearch:(query:string)=>void,debounceMs?:number,placeholder?:string,label?:string,className?:string}} props
 */
export function SearchBox({ value, defaultValue, onSearch, debounceMs, placeholder, label, className }: {
    value?: string;
    defaultValue?: string;
    onSearch: (query: string) => void;
    debounceMs?: number;
    placeholder?: string;
    label?: string;
    className?: string;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Facet filters from the ecommerce `getFacets`/`searchProducts` response:
 * `facets=[{key,label,values:[{value,count}]}]`. `value` maps facet key → selected
 * values; `onChange` receives the next map.
 * @param {{facets:ReadonlyArray<{key:string,label:string,values:ReadonlyArray<{value:string,count?:number}>}>,value:Record<string,string[]>,onChange:(next:Record<string,string[]>)=>void,onClear?:()=>void,clearLabel?:string}} props
 */
export function FilterPanel({ facets, value, onChange, onClear, clearLabel }: {
    facets: ReadonlyArray<{
        key: string;
        label: string;
        values: ReadonlyArray<{
            value: string;
            count?: number;
        }>;
    }>;
    value: Record<string, string[]>;
    onChange: (next: Record<string, string[]>) => void;
    onClear?: () => void;
    clearLabel?: string;
}): import("react/jsx-runtime").JSX.Element;
/**
 * Product rows from the ecommerce plugin satisfy this; extra fields are allowed.
 */
export type ProductLike = {
    _id?: string;
    title?: string;
    price?: number | string;
    currency?: string;
    image?: string;
    images?: string[];
};
/**
 * Cart lines from the cart context satisfy this.
 */
export type CartLineLike = {
    title?: string;
    price?: number | string;
    unitPrice?: number | string;
    quantity?: number | string;
    lineTotal?: number | string;
    currency?: string;
};
import React from 'react';
declare namespace AUTH_LABELS {
    let title: string;
    let phone: string;
    let phoneHint: string;
    let sendCode: string;
    let code: string;
    let verify: string;
    let password: string;
    let usePassword: string;
    let useCode: string;
    let resend: string;
    let resendIn: string;
    let seconds: string;
    let edit: string;
    let invalidPhone: string;
    let invalidCode: string;
    let required: string;
}
export {};
