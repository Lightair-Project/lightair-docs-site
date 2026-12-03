// The site's sections and their groups, in sidebar order. astro.config.mjs builds the sidebar
// from this, and the Markdown index (/llms.txt) lists pages in the same order.

/** @type {{ id: string, label: string, groups: { label: string, dir: string }[] }[]} */
export const STRUCTURE = [
  {
    id: "desktop",
    label: "Desktop",
    groups: [
      { label: "Get started", dir: "desktop/get-started" },
      { label: "Build your show", dir: "desktop/build-your-show" },
      { label: "Audio", dir: "desktop/audio" },
      { label: "Go live", dir: "desktop/go-live" },
      { label: "Record and edit", dir: "desktop/record-and-edit" },
      { label: "Chat, widgets and packages", dir: "desktop/chat-and-widgets" },
      { label: "Control and automate", dir: "desktop/control-and-automate" },
      { label: "Reference", dir: "desktop/reference" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    groups: [
      { label: "Get started", dir: "mobile/get-started" },
      { label: "Lightair Live", dir: "mobile/live" },
      { label: "Lightair Editor", dir: "mobile/editor" },
      { label: "Help", dir: "mobile/help" },
    ],
  },
  {
    id: "developers",
    label: "Developers",
    groups: [
      { label: "Control Lightair", dir: "developers/control" },
      { label: "Remote API methods", dir: "remote-api" },
      { label: "Extend Lightair", dir: "developers/extend" },
      { label: "Formats", dir: "developers/formats" },
      { label: "Lightair Core", dir: "developers/core" },
    ],
  },
];
