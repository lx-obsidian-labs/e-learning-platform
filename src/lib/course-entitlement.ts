export type CourseEntitlementOrder = {
  courseId: string | null
  planId: string | null
  status: string
}

/**
 * A completed course order grants only its named course.
 * A completed plan order (courseId null, planId set) grants plan access.
 * Pending, failed, refunded, and unlinked orders never grant access.
 */
export function orderGrantsCourseAccess(
  order: CourseEntitlementOrder,
  requestedCourseId: string
): boolean {
  if (order.status !== "COMPLETED") return false
  if (order.courseId) return order.courseId === requestedCourseId
  return Boolean(order.planId)
}
