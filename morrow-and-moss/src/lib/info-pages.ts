import type { MessageKey } from "@/lib/translations";

type InfoPage = { eyebrow: MessageKey; title: MessageKey; intro: MessageKey; sections: { heading: MessageKey; body: MessageKey }[] };
export const infoPages: Record<string, InfoPage> = {
  shipping: { eyebrow: "practical", title: "shippingReturns", intro: "shippingIntro", sections: [{ heading: "shipping", body: "shippingPolicy" }, { heading: "returns", body: "returnsPolicy" }, { heading: "orderingNote", body: "orderingBody" }] },
  contact: { eyebrow: "sayHello", title: "getInTouch", intro: "contactIntro", sections: [{ heading: "hereToHelp", body: "contactBody" }, { heading: "stayInLoop", body: "stayInLoopBody" }] },
  faq: { eyebrow: "goodToKnow", title: "faqTitle", intro: "faqIntro", sections: [{ heading: "canOrder", body: "canOrderBody" }, { heading: "howMade", body: "howMadeBody" }, { heading: "offerShipping", body: "offerShippingBody" }, { heading: "howCare", body: "howCareBody" }] },
};
