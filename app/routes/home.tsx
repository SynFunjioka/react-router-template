import { redirect } from "react-router";
import type { Route } from "./+types/home";

/**
 * Loader function that redirects root path to dashboard
 */
export function loader({}: Route.LoaderArgs) {
  return redirect("/dashboard");
}

/**
 * This component should never render due to the redirect in the loader
 */
export default function Home() {
  return null;
}
