import { useState } from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/choose-ui/badge";
import { NAV_SECTIONS, type Page } from "./nav";
import { NavContext } from "./doc/nav-context";
import { ChooseLogo } from "./choose-logo";
import { ThemeProvider } from "./theme";
import { ThemeToggle } from "./theme-toggle";
import IntroductionPage from "./pages/introduction";
import ColorsPage from "./pages/colors";
import TypographyPage from "./pages/typography";
import IconsPage from "./pages/icons";
import ButtonPage from "./pages/button";
import BadgePage from "./pages/badge";
import AlertBannerPage from "./pages/alert-banner";
import AspectRatioPage from "./pages/aspect-ratio";
import AvatarPage from "./pages/avatar";
import BreadcrumbDocPage from "./pages/breadcrumb";
import CardPage from "./pages/card";
import FramePage from "./pages/frame";
import InputPage from "./pages/input";
import ItemPage from "./pages/item";
import PaginationPage from "./pages/pagination";
import ButtonGroupPage from "./pages/button-group";
import CalendarPage from "./pages/calendar";
import DateSelectorPage from "./pages/date-selector";
import AlertDialogPage from "./pages/alert-dialog";
import AttachmentPage from "./pages/attachment";
import CheckboxPage from "./pages/checkbox";
import ComboboxPage from "./pages/combobox";
import ContextMenuPage from "./pages/context-menu";
import DropdownMenuPage from "./pages/dropdown-menu";
import EmptyPage from "./pages/empty";
import HoverCardPage from "./pages/hover-card";
import FiltersPage from "./pages/filters";
import RadioGroupPage from "./pages/radio-group";
import SelectPage from "./pages/select";
import SeparatorPage from "./pages/separator";
import SkeletonPage from "./pages/skeleton";
import SwitchPage from "./pages/switch";
import TabsPage from "./pages/tabs";
import TextareaPage from "./pages/textarea";
import TooltipPage from "./pages/tooltip";

// ---------------------------------------------------------------------------
// Page map
// ---------------------------------------------------------------------------

const PAGES: Record<Page, React.FC> = {
  introduction: IntroductionPage,
  colors: ColorsPage,
  typography: TypographyPage,
  icons: IconsPage,
  button: ButtonPage,
  badge: BadgePage,
  "alert-banner": AlertBannerPage,
  "aspect-ratio": AspectRatioPage,
  avatar: AvatarPage,
  breadcrumb: BreadcrumbDocPage,
  card: CardPage,
  frame: FramePage,
  input: InputPage,
  item: ItemPage,
  pagination: PaginationPage,
  "button-group": ButtonGroupPage,
  calendar: CalendarPage,
  "date-selector": DateSelectorPage,
  "alert-dialog": AlertDialogPage,
  attachment: AttachmentPage,
  checkbox: CheckboxPage,
  combobox: ComboboxPage,
  "context-menu": ContextMenuPage,
  "dropdown-menu": DropdownMenuPage,
  empty: EmptyPage,
  "hover-card": HoverCardPage,
  filters: FiltersPage,
  "radio-group": RadioGroupPage,
  select: SelectPage,
  separator: SeparatorPage,
  skeleton: SkeletonPage,
  switch: SwitchPage,
  tabs: TabsPage,
  textarea: TextareaPage,
  tooltip: TooltipPage,
};

// ---------------------------------------------------------------------------
// Compteur de composants par entrée de menu
// ---------------------------------------------------------------------------

/* Nombre de composants React exportés par chaque dossier de choose-ui/
   (ex. Card, CardHeader, CardContent…). Calculé à partir des modules eux-mêmes :
   seuls les exports en PascalCase qui sont des composants comptent, ce qui
   écarte les helpers (badgeVariants) et les types. Les pages de fondations
   n'ont pas de dossier et n'affichent pas de compteur. */
const CHOOSE_UI_MODULES = import.meta.glob<Record<string, unknown>>(
  "/components/choose-ui/*/index.{ts,tsx}",
  { eager: true },
);

const isComponent = (name: string, value: unknown) =>
  /^[A-Z]/.test(name) &&
  (typeof value === "function" ||
    (typeof value === "object" && value !== null && "$$typeof" in value));

const COMPONENT_COUNTS: Partial<Record<Page, number>> = Object.fromEntries(
  Object.entries(CHOOSE_UI_MODULES).map(([path, mod]) => [
    path.split("/").at(-2),
    Object.entries(mod).filter(([name, value]) => isComponent(name, value))
      .length,
  ]),
);

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------

export default function App() {
  const [page, setPage] = useState<Page>("introduction");
  const ActivePage = PAGES[page];

  return (
    <ThemeProvider>
      <NavContext.Provider value={{ page, setPage }}>
        <SidebarProvider>
          <Sidebar collapsible="none" className="sticky top-0 h-svh">
            <SidebarHeader className="px-4 py-4">
              <ChooseLogo className="h-5 w-auto self-start text-foreground" />
            </SidebarHeader>
            <SidebarContent>
              {NAV_SECTIONS.map((section) => (
                <SidebarGroup key={section.title}>
                  <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {section.items.map((item) => (
                        <SidebarMenuItem key={item.key}>
                          <SidebarMenuButton
                            isActive={page === item.key}
                            onClick={() => setPage(item.key)}
                          >
                            {item.label}
                            {COMPONENT_COUNTS[item.key] !== undefined && (
                              <Badge
                                variant="tertiary-light"
                                size="xs"
                                radius="full"
                                className="ml-auto"
                              >
                                {COMPONENT_COUNTS[item.key]}
                              </Badge>
                            )}
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </SidebarGroup>
              ))}
            </SidebarContent>
            <SidebarFooter className="px-4 py-4">
              <ThemeToggle />
            </SidebarFooter>
          </Sidebar>

          <SidebarInset>
            <ActivePage />
          </SidebarInset>
        </SidebarProvider>
      </NavContext.Provider>
    </ThemeProvider>
  );
}
