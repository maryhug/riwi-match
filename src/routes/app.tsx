import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { FloatingNav } from "@/components/app/FloatingNav";
import { Topbar } from "@/components/app/Topbar";
import { AppProvider, useApp } from "@/lib/app-context";
import { getSession } from "@/lib/api/auth.functions";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/app")({
  beforeLoad: async () => {
    const session = await getSession();
    if (!session.isAuthenticated) {
      throw redirect({ to: "/" });
    }
    if (session.user?.password_change_required) {
      throw redirect({ to: "/cambiar-contrasena" });
    }
    return { user: session.user };
  },
  component: AppLayout,
});

function AppLayout() {
  return (
    <AppProvider>
      <LayoutInner />
    </AppProvider>
  );
}

function LayoutInner() {
  const { navPosition } = useApp();
  const topOffset = navPosition === "top";
  return (
    <div
      className={cn(
        "app-shell flex min-h-dvh w-full min-w-0 flex-col overflow-x-clip transition-[padding] duration-500",
        topOffset && "pt-20",
        navPosition === "bottom" && "pb-24",
        navPosition === "left" && "pl-14 md:pl-28",
        navPosition === "right" && "pr-14 md:pr-28",
      )}
    >
      <Topbar />
      <main className="app-scroll-content w-full min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
      <FloatingNav />
      <Toaster richColors position="top-right" />
    </div>
  );
}
