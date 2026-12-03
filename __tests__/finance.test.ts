import { describe, test, expect } from "vitest";
import { checkMilestone } from "../lib/finance";

describe("checkMilestone logic", () => {
  test("Trả về null nếu số dư âm hoặc bằng 0", () => {
    expect(checkMilestone(-100, 1000, [])).toBeNull();
    expect(checkMilestone(0, 1000, [])).toBeNull();
  });

  test("Trả về null nếu chưa đạt mốc 50%", () => {
    expect(checkMilestone(499, 1000, [])).toBeNull();
  });

  test("Trả về 50 nếu đạt mốc 50% và chưa thông báo", () => {
    expect(checkMilestone(500, 1000, [])).toBe(50);
    expect(checkMilestone(600, 1000, [])).toBe(50);
  });

  test("Trả về 75 nếu đã thông báo 50% và đạt mốc 75%", () => {
    expect(checkMilestone(750, 1000, [50])).toBe(75);
    expect(checkMilestone(800, 1000, [50])).toBe(75);
  });

  test("Trả về 100 nếu đạt mốc 100%", () => {
    expect(checkMilestone(1000, 1000, [50, 75])).toBe(100);
    expect(checkMilestone(1500, 1000, [50, 75])).toBe(100);
  });

  test("Trả về null nếu đã thông báo hết các mốc đạt được", () => {
    expect(checkMilestone(800, 1000, [50, 75])).toBeNull();
  });
});