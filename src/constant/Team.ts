import { Team1, Team2, Team3 } from "../image";

export interface SalonItem {
  id: number;
  title: string;
  image: string;
  alt: string;
  buttonText: string;
}

export const salonData: SalonItem[] = [
  {
    id: 1,
    title: "OUR SALON",
    image: Team1,
    alt: "Our Salon",
    buttonText: "LEARN MORE",
  },
  {
    id: 2,
    title: "MEET THE TEAM",
    image: Team2,
    alt: "Meet the Team",
    buttonText: "LEARN MORE",
  },
  {
    id: 3,
    title: "BLOGS",
    image: Team3,
    alt: "Blogs",
    buttonText: "LEARN MORE",
  },
];