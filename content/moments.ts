export type MomentImage = {
  src: string;
  alt: string;
};

export type Moment = {
  title: string;
  description: string;
  date?: string;
  location?: string;
  images: MomentImage[];
};

// To add a moment:
// 1. Put its photos in public/images/moments/.
// 2. Add an object below using a public path such as
//    { src: "/images/moments/apiga.jpg", alt: "Laxman at APIGA" }.
// 3. Use a readable date such as "September 2026". Date and location are optional.
// Entries appear in the same order as this array, so place the newest first.
export const moments: Moment[] = [];
