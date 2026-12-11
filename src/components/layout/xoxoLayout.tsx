import { Outlet } from "react-router";
import Header from "./header";
import Footer from "./footer";
import type{ JSX } from "react";

export default function XoxoLayout() : JSX.Element{

    return (<div className="w-full flex flex-col relative text-sm
    justify-between min-h-screen font-roboto ">
        <header className="flex-none p-3 bg-base-300 mb-3
        fixed top-0 w-full z-40">
            <Header />
        </header>

        <main className="flex-1 max-w-262.5 w-9/10 mx-auto 
         rounded-lg mt-20  xl:mt-30 ">
            <Outlet />
        </main>

        <footer className="flex-none p-5 bg-base-300
        mt-40 sm:mt-20 z-40">
            <Footer />
        </footer>
    </div>)
}