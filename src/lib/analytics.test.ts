import { afterEach, describe, expect, it, vi } from "vitest";
import { toGoogleEvent, trackConversion } from "./analytics";

vi.mock("@vercel/analytics", () => ({ track: vi.fn() }));

describe("Google Analytics events", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("groups clicks by type and reports a sent form as a lead", () => {
    expect(toGoogleEvent("phone_hero_click")).toEqual({
      name: "phone_click",
      params: { placement: "hero" },
    });
    expect(toGoogleEvent("consultation_cta_click")).toEqual({
      name: "consultation_click",
      params: { placement: "cta" },
    });
    expect(toGoogleEvent("contact_form_success")).toEqual({ name: "generate_lead" });
    expect(toGoogleEvent("contact_form_failure")).toEqual({ name: "contact_form_failure" });
  });

  it("sends the event to Google when its tag is loaded", () => {
    const gtag = vi.fn();
    vi.stubGlobal("window", { gtag });

    trackConversion("phone_mobile_click");

    expect(gtag).toHaveBeenCalledWith("event", "phone_click", { placement: "mobile" });
  });

  it("never throws when the Google tag is blocked", () => {
    vi.stubGlobal("window", {});

    expect(() => trackConversion("contact_form_success")).not.toThrow();
  });
});
