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
// 2. Add an object below dusing a public path such as
//    { src: "/images/moments/apiga.jpg", alt: "Laxman at APIGA" }.
// 3. Use a readable date such as "September 2026". Date and location are optional.
// Entries appear in the same order as this array, so place the newest first.
export const moments: Moment[] = [
  {
    title: "APIGA 2026",
    description:
      "Exploring Internet governance, learning about the multistakeholder model, and connecting with the community at the Asia Pacific Internet Governance Academy.",
    date: "Sept, 2026",
    location: "Kathmandu",
    images: [
      {
        src: "/images/moments/apiga_1.jpg",
        alt: "me attending the Asia Pacific Internet Governance Academy 2026",
      },
    ],
  },
  {
    title: "Organizing a System Design Workshop",
    description:
      "Organized a five-day System Design workshop with IT Club Pulchowk, sponsored by SecurityPal AI, bringing students together to learn and explore system design.",
    location: "Pulchowk Campus",
    date: "Aug, 2026",
    images: [
      {
        src: "/images/moments/workshop_1.jpg",
        alt: "Laxman organizing the System Design workshop at Pulchowk Campus",
      },
      {
        src: "/images/moments/workshop_2.jpg",
        alt: "Participants at the System Design workshop sponsored by SecurityPal AI",
      },
      {
        src: "/images/moments/workshop_3.jpg",
        alt: "Participants at the System Design workshop sponsored by SecurityPal AI",
      },
      {
        src: "/images/moments/workshop_2.jpg",
        alt: "Participants at the System Design workshop sponsored by SecurityPal AI",
      },
    ],
  },
  {
    title: "Minor Project Defense",
    description: "Defending Our Minor Project, Project Title: IOE Sahayak",
    location: "Pulchowk, Lalitpur",
    date: "Aug, 2026",
    images: [
      {
        src: "/images/moments/minor_3.jpg",
        alt: "me standing before my depart",
      },
      {
        src: "/images/moments/minor_2.jpg",
        alt: "me infront of ictc",
      },
      {
        src: "/images/moments/minor_1.jpg",
        alt: "the team",
      },
    ],
  },

  {
    title: "Open Day at SecurityPal",
    description:
      "Exploring SecurityPal, meeting the team, and learning about their work in security and technology.",
    location: "SecurityPal, Kathmandu",
    date: "Feb, 2026",
    images: [
      {
        src: "/images/moments/secpal_1.jpg",
        alt: "me standing",
      },
      {
        src: "/images/moments/secpal_2.jpg",
        alt: "me infront of the photo album",
      },
    ],
  },

  {
    title: "AWS Student Community Day",
    description:
      "A day of exploring cloud computing and connecting with the AWS community.",
    date: "2025",
    location: "ACEM, Kathmandu ",
    images: [
      {
        src: "/images/moments/aws_1.png",
        alt: "me holding AWS and Cloud Storage props at AWS Student Community Day Nepal",
      },
      {
        src: "/images/moments/aws_2.png",
        alt: "me holding a developer prop in front of the AWS event backdrop",
      },
    ],
  },
  {
    title: "CTF IEEE",
    description:
      "Putting my cybersecurity and problem-solving skills to the test at a Capture the Flag competition organized by IEEE.",
    date: "July, 2025",
    location: "Kathmandu ",
    images: [
      {
        src: "/images/moments/ctf_1.jpg",
        alt: "the team",
      },
      {
        src: "/images/moments/ctf_2.jpg",
        alt: "",
      },
      {
        src: "/images/moments/ctf_3.jpg",
        alt: "the team",
      },
    ],
  },
];
