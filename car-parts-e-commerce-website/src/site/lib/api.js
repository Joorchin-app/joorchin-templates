import { saveInquiry, saveSubscriber, commerceMessage } from "@/site/services";
import {
  addCartLine,
  getCartLines,
  getOrderByNumber,
  getReviewsForPart,
  removeCartLine,
  saveOrder,
  searchSuggestions,
  updateCartLine
} from "@/site/lib/data";
import { getSessionId } from "@/site/lib/session";
import { shippingCentsFor, taxCentsFor } from "@/site/lib/pricing";
function cartResponse() {
  const sessionId = getSessionId({ create: true });
  const lines = getCartLines(sessionId);
  return {
    items: lines,
    count: lines.reduce((total, item) => total + item.quantity, 0),
    subtotalCents: lines.reduce((total, item) => total + item.lineTotalCents, 0)
  };
}
function cartGet() {
  return cartResponse();
}
function cartAdd(partId, quantity) {
  const sessionId = getSessionId({ create: true });
  addCartLine(sessionId, partId, quantity);
  return cartResponse();
}
function cartPatch(partId, quantity) {
  const sessionId = getSessionId({ create: true });
  updateCartLine(sessionId, partId, quantity);
  return cartResponse();
}
function cartDelete(partId, clearAll) {
  const sessionId = getSessionId({ create: true });
  removeCartLine(sessionId, partId, clearAll);
  return cartResponse();
}
async function searchGet(term) {
  if (!term.trim() || term.trim().length < 2) return { items: [] };
  const parts = await searchSuggestions(term, 6);
  return {
    items: parts.map((part) => ({
      slug: part.slug,
      name: part.name,
      brandName: part.brandName,
      categoryName: part.categoryName,
      priceCents: part.priceCents,
      imageUrl: part.imageUrl
    }))
  };
}
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
async function newsletterPost(email, source) { await saveSubscriber(email,source); return {ok:true,message:"Subscription saved / عضویت ثبت شد"};
}
const EMAIL_RE_ORDER = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const METHODS = ["ground", "express", "pickup"];
function ordersPost() { return {ok:false,error:commerceMessage};
}
async function ordersGet() { return {ok:false,error:commerceMessage};
}
function orderNumber() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const noise = Math.floor(Math.random() * 1296).toString(36).toUpperCase().padStart(2, "0");
  return `APX-${stamp}${noise}`;
}
async function reviewsPost() { return {ok:false,error:"Reviews require a published ecommerce product and moderation setup. / ثبت نظر هنوز راه‌اندازی نشده است."};
}
const SUPPORT_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
async function supportPost(input) { await saveInquiry(input); return {ok:true,message:"Message saved / پیام ثبت شد"};
}
export {
  cartAdd,
  cartDelete,
  cartGet,
  cartPatch,
  newsletterPost,
  orderNumber,
  ordersGet,
  ordersPost,
  reviewsPost,
  searchGet,
  supportPost
};
