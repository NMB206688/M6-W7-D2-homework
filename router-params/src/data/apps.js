// Uses your JPGs inside src/images/
import netflix from "../images/netflix.jpg";
import hbomax from "../images/hbomax.jpg";
import hulu from "../images/hulu.jpg";
import primevideo from "../images/prime.jpg";

export const APPS = [
  { name: "Netflix",     slug: "netflix",     img: netflix },
  { name: "HBO Max",     slug: "hbomax",      img: hbomax },
  { name: "Hulu",        slug: "hulu",        img: hulu },
  { name: "Prime Video", slug: "prime",       img: primevideo },
];

export function getAppBySlug(slug) {
  return APPS.find((a) => a.slug === slug);
}
