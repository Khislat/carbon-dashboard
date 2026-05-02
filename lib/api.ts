import type { Company, Country, Post } from "@/lib/types";
import { companies as seedCompanies, countries as seedCountries, posts as seedPosts } from "@/lib/seed";

function cloneCompany(c: Company): Company {
  return { ...c, emissions: c.emissions.map((e) => ({ ...e })) };
}

let _countries: Country[] = seedCountries.map((c) => ({ ...c }));
let _companies: Company[] = seedCompanies.map(cloneCompany);
let _posts: Post[] = seedPosts.map((p) => ({ ...p }));

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));
const jitter = () => 200 + Math.random() * 600;
/** ~15% failure rate for write operations (assignment range 10–20%). */
const maybeFail = () => Math.random() < 0.15;

function newId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export async function fetchCountries(): Promise<Country[]> {
  await delay(jitter());
  return _countries.map((c) => ({ ...c }));
}

export async function fetchCompanies(): Promise<Company[]> {
  await delay(jitter());
  return _companies.map(cloneCompany);
}

export async function fetchPosts(): Promise<Post[]> {
  await delay(jitter());
  return _posts.map((p) => ({ ...p }));
}

export async function createOrUpdatePost(
  p: Omit<Post, "id"> & { id?: string }
): Promise<Post> {
  await delay(jitter());
  if (maybeFail()) {
    throw new Error("Save failed");
  }
  if (p.id) {
    const next: Post = { ...(p as Post) };
    _posts = _posts.map((x) => (x.id === p.id ? next : x));
    return next;
  }
  const created: Post = { ...p, id: newId() };
  _posts = [..._posts, created];
  return created;
}

/** Test / storybook hook: reset in-memory store to seed data. */
export function __resetApiStateForTests(): void {
  _countries = seedCountries.map((c) => ({ ...c }));
  _companies = seedCompanies.map(cloneCompany);
  _posts = seedPosts.map((p) => ({ ...p }));
}
