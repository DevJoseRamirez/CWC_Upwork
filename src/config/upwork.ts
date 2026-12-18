// Name shown in the header, footer and page titles.
// For joseramirez.dev, set PUBLIC_BRAND to "Jose Ramirez" in that Vercel project.
export const BRAND: string = import.meta.env.PUBLIC_BRAND ?? "Convert With Clarity";

// "Reply to my proposal" buttons open the client's own job posts and proposals.
export const REPLY_URL = "https://www.upwork.com/nx/wm/all-jobs/?statuses=open,drafts";

// For visitors who don't have a proposal from you yet.
export const UPWORK_URL = "https://www.upwork.com/freelancers/joseshopify";

// Paste the video's embed link here (Wistia, Loom, YouTube or Vimeo).
// While it is empty, the landing page shows your work in that spot.
export const VIDEO_EMBED_URL: string =
  "https://fast.wistia.net/embed/iframe/zzefwhxiu8?playerColor=14a800";

// What Google is told about the video. Update it if you change the video or its thumbnail.
export const VIDEO = {
  name: "How I grow Shopify stores",
  description:
    "Jose Ramirez walks through Shopify and Klaviyo case studies and how working together goes.",
  thumbnailUrl:
    "https://embed-ssl.wistia.com/deliveries/4a2d37e55390dffb0414ed426b4f6e59.jpg?image_crop_resized=960x524",
  uploadDate: "2026-12-18T19:07:44Z",
  duration: "PT4M1S",
};

// Your photo for "Who you'd work with". Put the file in public/upwork and add its path, like "/upwork/jose.jpg".
export const PHOTO: string = "";

// Case study images. Put files in public/upwork and add their paths, like "/upwork/estates-home-before.webp".
// Each group shows on the page once every path in that group is filled in.
export const IMAGES: Record<string, string> = {
  // Estates Liquor: homepage before and after (4:3)
  estatesHomeBefore: "",
  estatesHomeAfter: "",
  // Estates Liquor: cart and post-purchase offer (4:3)
  estatesCart: "",
  estatesPostPurchase: "",
  // Estates Liquor: three emails (3:4, cropped from the top)
  estatesEmail1: "",
  estatesEmail2: "",
  estatesEmail3: "",
  // Simply Revival: checkout before and after (4:3)
  simplyCheckoutBefore: "",
  simplyCheckoutAfter: "",
  // Simply Revival: four Shopify report charts (1417×832), shown under the results table
  simplySalesApr: "",
  simplySalesMay: "",
  simplyConvJan: "",
  simplyConvJun: "",
};
