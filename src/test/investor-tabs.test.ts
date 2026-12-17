import { describe, expect, it } from "vitest";
import { availableInvestorTabs, resolveInvestorTab } from "@/config/offer";

describe("Investor tabs", () => {
  it("combines documents and videos while keeping old video links working", () => {
    expect(
      availableInvestorTabs("open")
        .filter((tab) => tab.id === "documents" || tab.id === "videos")
        .map((tab) => tab.id),
    ).toEqual(["documents"]);
    expect(resolveInvestorTab("videos", "open")).toBe("documents");
  });
  it("keeps the companies section removed for now", () => {
    expect(availableInvestorTabs("open").some((tab) => tab.id === "companies")).toBe(false);
    expect(resolveInvestorTab("companies", "open")).toBe("overview");
  });
  it("opens the selected section in its matching tab", () => {
    for (const tab of availableInvestorTabs("open")) {
      expect(resolveInvestorTab(tab.id, "open")).toBe(tab.id);
    }
  });
  it("keeps overview and advice shortcuts connected to their panels", () => {
    expect(resolveInvestorTab("offer", "open")).toBe("overview");
    expect(resolveInvestorTab("kwela", "open")).toBe("overview");
    expect(resolveInvestorTab("advice", "open")).toBe("help");
  });
  it("does not offer applications after the offer closes", () => {
    for (const stage of ["closed", "results", "trading"] as const) {
      expect(availableInvestorTabs(stage).some((tab) => tab.id === "how-to-apply")).toBe(false);
      expect(resolveInvestorTab("how-to-apply", stage)).toBe(
        stage === "closed" ? "overview" : stage === "results" ? "results" : "tokenholders",
      );
    }
  });
  it("defaults to the stage's primary information for unknown tabs", () => {
    expect(resolveInvestorTab("unknown", "open")).toBe("overview");
    expect(resolveInvestorTab(undefined, "results")).toBe("results");
    expect(resolveInvestorTab(undefined, "trading")).toBe("tokenholders");
  });
});
