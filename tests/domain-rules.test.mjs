import { describe, expect, it } from "bun:test";
import { BRANCH_CONTACT_EMAIL, BRANCHES, BRANCH_SERVICE_TIME, branchState, normalizeState, sortBranches } from "../src/lib/branches-data.ts";
import { nextOccurrence } from "../src/lib/event-recurrence.ts";
import { getUpNext } from "../src/lib/events-up-next.ts";
import { DOLLAR_DONATION_ACCOUNT, GIVING_ACCOUNTS } from "../src/lib/giving-data.ts";
import { APP_LINKS, TESTIMONY_EMAIL } from "../src/lib/church-data.ts";

describe("confirmed church details", () => {
  it("keeps all 67 unique branches available in alphabetical order", () => {
    expect(BRANCHES).toHaveLength(67);
    expect(new Set(BRANCHES.map((branch) => branch.name)).size).toBe(67);
    const sorted = sortBranches(BRANCHES);
    expect(sorted[0]?.name).toBe("Abuja Branch 1");
    expect(sorted.at(-1)?.name).toBe("Yemetu");
  });

  it("normalizes canonical state names without loose partial matches", () => {
    expect(normalizeState("  lAgOs . STATE ")).toBe("Lagos");
    expect(normalizeState("Federal Capital Territory")).toBe("Federal Capital Territory");
    expect(normalizeState("FCT")).toBe("Federal Capital Territory");
    expect(normalizeState("Lagosian")).toBeNull();
    expect(normalizeState("Oyo Stae")).toBeNull();
  });

  it("leaves the UK branch international and branches without a state unassigned", () => {
    const uk = BRANCHES.find((branch) => branch.international);
    expect(uk?.country).toBe("United Kingdom");
    expect(uk ? branchState(uk) : "missing").toBeNull();
  });

  it("uses the confirmed branch service time and church-office contact", () => {
    expect(BRANCH_SERVICE_TIME).toBe("7:30 AM");
    expect(BRANCH_CONTACT_EMAIL).toBe("admin@seedofchrist.org");
    expect(BRANCHES.some((branch) => "phone" in branch)).toBe(false);
  });

  it("keeps only the three supplied bank accounts", () => {
    expect(GIVING_ACCOUNTS).toEqual([
      { bank: "First Bank", number: "3032670285", name: "Solomon Mustapha Oni" },
      { bank: "Zenith Bank", number: "1015298950", name: "Seed of Christ Golden Church" },
    ]);
    expect(DOLLAR_DONATION_ACCOUNT).toEqual({
      bank: "Zenith Bank",
      number: "5071744662",
      name: "Mustapha Solomon",
    });
  });

  it("keeps testimony email as the reviewed, email-only destination", () => {
    expect(TESTIMONY_EMAIL).toBe("testimonies@seedofchrist.org");
  });

  it("uses the exact church app store destinations", () => {
    expect(APP_LINKS.android).toBe("https://play.google.com/store/apps/details?id=com.churchcast.scgc");
    expect(APP_LINKS.ios).toBe("https://apps.apple.com/us/app/seed-of-christ-golden-church/id6797294392");
  });
});

describe("recurring events in West Africa Time", () => {
  it("selects the same nearest chronological event through the shared selector", () => {
    const next = getUpNext(new Date("2026-12-07T07:45:00.000Z"));
    expect(next?.event.name).toBe("Power to Reign as Kings");
    expect(next?.recurrence).toBe("wednesday");
    expect(next?.occurrence.toISOString()).toBe("2026-12-08T23:00:00.000Z");
  });

  it("advances at the exact weekly start time instead of staying at zero", () => {
    expect(nextOccurrence("sunday-8", new Date("2026-12-13T07:00:00.000Z")).toISOString())
      .toBe("2026-12-20T07:00:00.000Z");
  });

  it("handles last-weekend and first/second Friday month boundaries", () => {
    const now = new Date("2026-12-15T07:45:00.000Z");
    expect(nextOccurrence("last-weekend", now).toISOString()).toBe("2026-12-25T23:00:00.000Z");
    expect(nextOccurrence("first-friday", now).toISOString()).toBe("2026-12-31T23:00:00.000Z");
    expect(nextOccurrence("second-friday", now).toISOString()).toBe("2027-01-07T23:00:00.000Z");
  });

  it("handles February dates in a leap year", () => {
    expect(nextOccurrence("first-three-days", new Date("2028-02-01T22:30:00.000Z")).toISOString())
      .toBe("2028-02-01T23:00:00.000Z");
  });
});