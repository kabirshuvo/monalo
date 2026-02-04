import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import LandingPage from "./(public)/landing/page";
import HomePage from "./home/page";

// Render Landing for guests and Home for signed-in users.
export default async function Page() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <LandingPage />;
  }

  return <HomePage />;
}
