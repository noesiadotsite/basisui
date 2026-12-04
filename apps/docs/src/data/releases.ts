// The release table. Releases continue as minors; no date is set for 1.0.
export const releases = [
  {
    version: "0.1.0",
    group: "The working foundation",
    what: "tokens, fonts, the ground, text, buttons, fields and choices, editing in place, file upload, alerts and marks, the dialog, the tooltip, images, avatars, cards",
    state: "released",
  },
  {
    version: "0.2.0",
    group: "Forms, complete",
    what: "ChipGroup, Toggle, ToggleGroup, TagInput, NumberInput, PinInput, Slider, Combobox, SearchField, PasswordField, a form's summary of errors",
  },
  {
    version: "0.3.0",
    group: "Opening and disclosure",
    what: "Popover, Menu, ContextMenu, Sheet, Panel, CardInPlace, Collapsible, Accordion, Tabs, HoverCard, Toast",
  },
  {
    version: "0.4.0",
    group: "The frame and navigation",
    what: "AppFrame, Sidebar, Rail, PlaceList, PhonePlaces, TopBar, BackButton, FocusMode, Breadcrumb, Pagination, Steps, Toolbar",
  },
  {
    version: "0.5.0",
    group: "Data and states",
    what: "Table, DataList, Stat, Timeline, Tag, Empty, Skeleton, Failed, ScrollArea, Clipboard",
  },
  {
    version: "0.6.0",
    group: "Media",
    what: "Figure, AspectRatio, Carousel, PhotoViewer, AvatarGroup, upload queues with retry",
  },
  {
    version: "0.7.0",
    group: "@basis-ui/math",
    what: "Math, Paper, PaperRow, LineHelp, WritingBar, Keypad, PhotoSource",
  },
  { version: "0.8.0", group: "Dates and time", what: "Calendar, DatePicker, DateRangePicker, TimeField" },
  { version: "0.9.0 and on", group: "Composition", what: "Command, Menubar, NavigationMenu, Resizable, charts" },
] as const;
