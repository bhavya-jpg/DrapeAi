import React from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { X } from "lucide-react"; // Assuming lucide-react is available, or use standard icon
import { Link } from "react-router-dom";

export const SignUp = () => {
  return (
    <main className="bg-[#f6f1e9] min-h-screen w-full flex items-center justify-center relative p-4">
      <Card className="w-full max-w-md bg-[#ebe4db] rounded-[9px] shadow-xl border-0 animate-fade-in relative">
        <Link 
          to="/" 
          className="absolute right-4 top-4 p-2 hover:bg-black/5 rounded-full transition-colors"
        >
          <X className="w-6 h-6 text-black/70" />
        </Link>
        
        <CardContent className="flex flex-col items-start p-8 md:p-12">
            <header className="mb-4">
               <span className="text-gray-500 font-medium">Sign In</span> 
            </header>
            
          <h1 className="text-3xl font-semibold mb-6 flex items-center gap-2">
            Early Access
          </h1>

          <p className="text-gray-500 mb-8 text-lg">
            Studio-grade high fashion visuals, generated in just minutes.
          </p>

          <form className="w-full space-y-6">
            <div className="space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="w-full bg-transparent border-b border-gray-300 py-3 text-lg outline-none focus:border-black transition-colors placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-2">
              <input
                type="tel"
                placeholder="Phone no."
                className="w-full bg-transparent border-b border-gray-300 py-3 text-lg outline-none focus:border-black transition-colors placeholder:text-gray-400"
              />
            </div>

            <Button className="w-full h-12 mt-8 bg-[#21093a] hover:bg-[#21093a]/90 text-white rounded-md text-base font-semibold">
              Join the Waitlist
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
};
