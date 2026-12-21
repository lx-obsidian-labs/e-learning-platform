import { describe, expect, it } from "vitest"
import { orderGrantsCourseAccess } from "../course-entitlement"

describe("orderGrantsCourseAccess", () => {
  it("allows a completed order for the requested course", () => {
    expect(orderGrantsCourseAccess(
      { courseId: "course-a", planId: null, status: "COMPLETED" },
      "course-a"
    )).toBe(true)
  })

  it("does not allow a completed order for a different course", () => {
    expect(orderGrantsCourseAccess(
      { courseId: "course-a", planId: null, status: "COMPLETED" },
      "course-b"
    )).toBe(false)
  })

  it("allows a completed plan-level order", () => {
    expect(orderGrantsCourseAccess(
      { courseId: null, planId: "plan-a", status: "COMPLETED" },
      "course-b"
    )).toBe(true)
  })

  it.each(["PENDING", "FAILED", "REFUNDED"])(
    "rejects a plan order with status %s",
    (status) => {
      expect(orderGrantsCourseAccess(
        { courseId: null, planId: "plan-a", status },
        "course-a"
      )).toBe(false)
    }
  )

  it("rejects an order with neither a course nor a plan", () => {
    expect(orderGrantsCourseAccess(
      { courseId: null, planId: null, status: "COMPLETED" },
      "course-a"
    )).toBe(false)
  })
})
