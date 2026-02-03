import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";

export const getSessionServer = async () => getServerSession(authOptions);

export const requireAdmin = async () => {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    throw new Error("Forbidden");
  }

  return session;
};
