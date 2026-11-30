import { useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Briefcase,
  ListChecks,
  PhoneCall,
  Users,
  DollarSign,
  Settings,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  LogOut,
  LockKeyhole,
  Plus,
} from "lucide-react";
import { useApp, type NavPosition } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";
import { USER_ROLE_LABEL, type UserRole } from "@/lib/types/enums";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const items: { to: string; label: string; icon: typeof Briefcase; roles: UserRole[] }[] = [
  { to: "/app", label: "Inicio", icon: Briefcase, roles: ["ADMIN", "RECRUITER", "TA_LEADER"] },
  { to: "/app/sets", label: "Sets", icon: ListChecks, roles: ["ADMIN", "RECRUITER", "TA_LEADER"] },
  {
    to: "/app/profiling",
    label: "Profiling",
    icon: PhoneCall,
    roles: ["ADMIN", "RECRUITER", "TA_LEADER"],
  },
  { to: "/app/equipo", label: "Equipo", icon: Users, roles: ["ADMIN", "TA_LEADER"] },
  {
    to: "/app/costos",
    label: "Costos",
    icon: DollarSign,
    roles: ["ADMIN", "RECRUITER", "TA_LEADER"],
  },
  { to: "/app/admin", label: "Admin", icon: Settings, roles: ["ADMIN", "TA_LEADER"] },
];

const wrapperPos: Record<NavPosition, string> = {
  top: "top-4 left-1/2 -translate-x-1/2 flex-row",
  bottom: "bottom-4 left-1/2 -translate-x-1/2 flex-row",
  left: "left-1 top-1/2 -translate-y-1/2 flex-col md:left-4",
  right: "right-1 top-1/2 -translate-y-1/2 flex-col md:right-4",
};

const moveOptions: { pos: NavPosition; label: string; icon: typeof ChevronUp }[] = [
  { pos: "top", label: "Arriba", icon: ChevronUp },
  { pos: "bottom", label: "Abajo", icon: ChevronDown },
  { pos: "left", label: "Izquierda", icon: ChevronLeft },
  { pos: "right", label: "Derecha", icon: ChevronRight },
];

export function FloatingNav() {
  const { navPosition, setNavPosition, navExpandedLocked, setNavExpandedLocked } = useApp();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const role = user?.role ?? "RECRUITER";
  const visible = items.filter((i) => i.roles.includes(role));
  const isVertical = navPosition === "left" || navPosition === "right";

  const [navExpanded, setNavExpanded] = useState(false);
  const isNavExpanded = navExpanded || navExpandedLocked;

  const isSets = path === "/app/sets" || path.startsWith("/app/sets/");
  const buttonText = isSets ? "Nuevo set" : "Crear proceso";

  const pillClass = cn(
    "flex items-center gap-1 rounded-full border border-border/60 bg-card/85 p-1 shadow-sm backdrop-blur-xl md:p-1.5",
    isVertical && "flex-col",
  );

  const bubbleBtn = "grid h-11 w-11 shrink-0 place-items-center rounded-full transition";

  const dropdownSide =
    navPosition === "left"
      ? "right"
      : navPosition === "right"
        ? "left"
        : navPosition === "bottom"
          ? "top"
          : "bottom";

  const dropdownAlign = navPosition === "left" || navPosition === "right" ? "end" : "start";

  return (
    <div
      className={cn(
        "fixed z-40 flex items-center gap-1 md:gap-3",
        "transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
        wrapperPos[navPosition],
      )}
      style={{ willChange: "transform" }}
    >
      <div
        className={cn("flex items-center gap-1 md:gap-3", isVertical ? "flex-col" : "flex-row")}
        onMouseLeave={() => setNavExpanded(false)}
      >
        {/* Separated "add" / brand button */}
        <Link
          to={isSets ? "/app/sets/nuevo" : "/app/procesos/nuevo"}
          className={cn(
            "flex shrink-0 items-center justify-center rounded-full border border-border/60 bg-primary text-primary-foreground shadow-sm hover:scale-105 transition-all duration-300",
            isVertical ? "h-11 w-11 md:h-12 md:w-12" : "group/btn h-12 px-2 md:px-3.5",
          )}
          aria-label={buttonText}
        >
          <Plus className="h-5 w-5 shrink-0" />
          {!isVertical && (
            <span className="ml-0 hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-300 md:inline group-hover/btn:ml-2 group-hover/btn:max-w-28 group-hover/btn:opacity-100">
              {buttonText}
            </span>
          )}
        </Link>

        {/* Main nav pill */}
        <nav onMouseEnter={() => setNavExpanded(true)} className={pillClass}>
          {visible.map((item) => {
            const Icon = item.icon;
            const active = path === item.to || (item.to !== "/app" && path.startsWith(item.to));

            const isLeft = navPosition === "left";
            const isRight = navPosition === "right";

            return (
              <div
                key={item.to}
                className={cn(
                  "relative group/item flex items-center justify-center h-9 shrink-0 z-10",
                  "transition-all duration-300 ease-in-out",
                  isVertical ? "w-9" : "w-auto",
                )}
              >
                <Link
                  to={item.to}
                  className={cn(
                    "flex items-center h-9 rounded-full overflow-hidden transition-all duration-300 ease-in-out",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    isVertical ? "absolute" : "relative px-1 md:px-2",
                    isLeft && isVertical ? "left-0" : "",
                    isRight && isVertical ? "right-0" : "",
                  )}
                  aria-label={item.label}
                >
                  <div
                    className={cn(
                      "grid h-9 shrink-0 place-items-center transition-all duration-300 ease-in-out",
                      isVertical ? "w-9" : "w-5 md:mr-2",
                      isLeft && isVertical
                        ? "order-1"
                        : isRight && isVertical
                          ? "order-2"
                          : "order-1",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span
                    className={cn(
                      "hidden whitespace-nowrap text-sm font-medium transition-all duration-300 ease-in-out md:inline",
                      !isVertical &&
                        (active
                          ? "max-w-24 opacity-100 pr-1.5"
                          : cn(
                              "max-w-0 opacity-0",
                              isNavExpanded && "max-w-24 opacity-100 pr-1.5",
                            )),
                      isVertical &&
                        (isNavExpanded
                          ? "max-w-24 opacity-100"
                          : "max-w-0 opacity-0 group-hover/item:max-w-24 group-hover/item:opacity-100"),
                      isLeft && isVertical
                        ? cn("order-2", isNavExpanded ? "pr-3" : "group-hover/item:pr-3")
                        : "",
                      isRight && isVertical
                        ? cn("order-1", isNavExpanded ? "pl-3" : "group-hover/item:pl-3")
                        : "",
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Separated utility pill (avatar with options) */}
      <div className={pillClass}>
        <DropdownMenu>
          <DropdownMenuTrigger
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground cursor-pointer hover:opacity-90 transition shadow-sm focus:outline-none"
            aria-label={`Opciones de ${
              user ? `${user.name} ${user.last_name}` : USER_ROLE_LABEL[role]
            }`}
            title={
              user
                ? `${user.name} ${user.last_name} · ${USER_ROLE_LABEL[role]}`
                : USER_ROLE_LABEL[role]
            }
          >
            {user ? `${user.name[0] ?? ""}${user.last_name[0] ?? ""}`.toUpperCase() : "?"}
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side={dropdownSide}
            align={dropdownAlign}
            sideOffset={10}
            className="w-56 p-1.5 shadow-xl border border-border bg-card/95 backdrop-blur-md"
          >
            <div className="px-2.5 py-2 mb-1 rounded-lg bg-muted/50 border border-border/50">
              <p className="text-xs font-bold text-foreground truncate">
                {user ? `${user.name} ${user.last_name}` : "Usuario"}
              </p>
              <p className="text-[11px] text-muted-foreground truncate">{user?.email ?? ""}</p>
              <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-primary/10 text-primary border border-primary/20">
                {USER_ROLE_LABEL[role]}
              </span>
            </div>
            {(role === "ADMIN" || role === "TA_LEADER") && (
              <>
                <DropdownMenuItem asChild className="cursor-pointer gap-2 text-xs font-medium">
                  <Link to="/app/admin">
                    <Settings className="h-3.5 w-3.5" /> Ajustes y usuarios
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuLabel className="text-[10px] uppercase tracking-widest text-muted-foreground px-2 pt-1">
              Mover barra a
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {moveOptions.map((o) => {
              const OIcon = o.icon;
              return (
                <DropdownMenuItem
                  key={o.pos}
                  onClick={() => setNavPosition(o.pos)}
                  className={cn(
                    "cursor-pointer gap-2 text-xs",
                    navPosition === o.pos && "text-primary font-semibold bg-primary/10",
                  )}
                >
                  <OIcon className="h-3.5 w-3.5" /> {o.label}
                </DropdownMenuItem>
              );
            })}
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={navExpandedLocked}
              onCheckedChange={setNavExpandedLocked}
              className="cursor-pointer gap-2 text-xs"
            >
              <LockKeyhole className="h-3.5 w-3.5" /> Bloquear expandida
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer gap-2 text-xs text-destructive focus:text-destructive"
              onClick={() => {
                void logout().then(() => navigate({ to: "/" }));
              }}
            >
              <LogOut className="h-3.5 w-3.5" /> Cerrar sesión
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
