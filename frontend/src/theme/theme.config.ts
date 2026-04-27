export type ThemeConfig = {
  projectName: string;
  displayName: string;
  domain: string;
  designTemplateId?: string;
  designTemplateName?: string;
  style: string;
  styleDescription?: string;
  colors: Record<string, string>;
  radius: string;
  density: string;
  vector: string;
  vectorFamily?: string;
  illustration?: {
    title: string;
    motifs: string[];
  };
  sidebarVariant: string;
  cardStyle: string;
  layout?: Record<string, string>;
};

export const themeConfig: ThemeConfig = {
  "projectName": "catering-management-system",
  "displayName": "Catering Management",
  "domain": "hospitality-catering",
  "designTemplateId": "hospitality-sidebar-ops",
  "designTemplateName": "Catering Management Sidebar Ops",
  "style": "hospitality-major-project",
  "styleDescription": "Catering Management layout with hospitality-vector visuals and domain-specific controls.",
  "colors": {
    "primary": "#9f1239",
    "accent": "#f59e0b",
    "background": "#fff1f2",
    "surface": "#ffffff",
    "muted": "#fecdd3",
    "text": "#111827"
  },
  "radius": "10px",
  "density": "comfortable",
  "vector": "hospitality-vector",
  "vectorFamily": "hospitality-catering",
  "illustration": {
    "title": "Catering Management visual",
    "motifs": [
      "Catering Guests",
      "Catering Reservations",
      "Catering Rooms / Tables",
      "Catering Service Orders"
    ]
  },
  "sidebarVariant": "sidebar-ops",
  "cardStyle": "insight-panel",
  "layout": {
    "variant": "sidebar-ops"
  }
};
