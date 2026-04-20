import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const isAuth = !!token;
        const { pathname } = req.nexturl;

        // Protect /admin routes
        if (pathname.startsWith("/admin")) {
            if (!isAuth || token.role !== "ADMIN") {
                return NextResponse.redirect(new URL("/auth/signin", req.url));
            }
        }

        // Protect /seller routes
        if (pathname.startsWith("/seller")) {
            if (!isAuth || (token.role !== "SELLER" && token.role !== "ADMIN")) {
                return NextResponse.redirect(new URL("/auth/signin", req.url));
            }
        }

        // Protect /dashboard (User)
        if (pathname.startsWith("/dashboard")) {
            if (!isAuth) {
                return NextResponse.redirect(new URL("/auth/signin", req.url));
            }
        }

        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
    }
);

export const config = {
    matcher: ["/admin/:path*", "/seller/:path*", "/dashboard/:path*"],
};
