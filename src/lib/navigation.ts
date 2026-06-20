export interface NavItem {
  href: string;
  label: string;
  icon: "dashboard" | "opportunities" | "contacts" | "companies" | "activities" | "settings";
}

export interface NavSection {
  title?: string;
  items: NavItem[];
}

export const workspaceName = "Minimal CRM";

export const navSections: NavSection[] = [
  {
    items: [
      { href: "/", label: "Dashboard", icon: "dashboard" },
      { href: "/opportunities", label: "Opportunities", icon: "opportunities" },
    ],
  },
  {
    title: "Records",
    items: [
      { href: "/contacts", label: "Contacts", icon: "contacts" },
      { href: "/companies", label: "Companies", icon: "companies" },
    ],
  },
  {
    title: "Activity",
    items: [
      { href: "/activities", label: "Activities", icon: "activities" },
    ],
  },
];

export const settingsNavItem: NavItem = {
  href: "/settings",
  label: "Settings",
  icon: "settings",
};

export interface BreadcrumbSegment {
  label: string;
  href?: string;
}

export function getBreadcrumbs(
  pathname: string,
  opportunityTitle?: string,
): BreadcrumbSegment[] {
  const segments: BreadcrumbSegment[] = [{ label: "Sales", href: "/" }];

  switch (pathname) {
    case "/":
      segments.push({ label: "Dashboard" });
      break;
    case "/opportunities":
      segments.push({ label: "Opportunities", href: "/opportunities" });
      if (opportunityTitle) {
        segments.push({ label: opportunityTitle });
      }
      break;
    case "/contacts":
      segments.push({ label: "Contacts" });
      break;
    case "/companies":
      segments.push({ label: "Companies" });
      break;
    case "/activities":
      segments.push({ label: "Activities" });
      break;
    case "/settings":
      segments.push({ label: "Settings" });
      break;
    default:
      segments.push({ label: "Page" });
  }

  return segments;
}
