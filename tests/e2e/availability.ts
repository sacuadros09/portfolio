/**
 * The owner has closed "Quick preview" and "Case study" for every project. The preserved modal and
 * case study code is still tested: a build made with ENABLE_ALL_PROJECT_ACTIONS=1 (labs on) opens
 * them. Tests of the open state run only there; tests of the closed state run on a normal build.
 */
export const actionsOpen = process.env.ENABLE_ALL_PROJECT_ACTIONS === "1";
export const openOnly = "needs a build with ENABLE_ALL_PROJECT_ACTIONS=1";
export const closedOnly = "the owner's decision applies to a normal build";
