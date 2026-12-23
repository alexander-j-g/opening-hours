import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Landing from "@/pages/landing";
import CombinedView from "@/pages/combined-view";
import SpaceDetail from "@/pages/space-detail";
import Booking from "@/pages/booking";
import Bookings from "@/pages/bookings";
import AddSpace from "@/pages/add-space";
import Success from "@/pages/success";
import Profile from "@/pages/profile";
import Login from "@/pages/login";
import Register from "@/pages/register";
import { Imprint, Privacy } from "@/pages/legal";
import CurrentBooking from "@/pages/current-booking";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/time" component={CombinedView} />
      <Route path="/map" component={CombinedView} />
      <Route path="/spaces" component={CombinedView} />
      <Route path="/space/:id" component={SpaceDetail} />
      <Route path="/book/:id" component={Booking} />
      <Route path="/bookings" component={Bookings} />
      <Route path="/current-booking/:id" component={CurrentBooking} />
      <Route path="/add-space" component={AddSpace} />
      <Route path="/profile" component={Profile} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      {/* The old thesis page; the team section on the landing page replaces it */}
      <Route path="/about"><Redirect to="/#ueber-uns" replace /></Route>
      <Route path="/impressum" component={Imprint} />
      <Route path="/datenschutz" component={Privacy} />
      <Route path="/success" component={Success} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
