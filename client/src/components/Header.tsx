import { Bot, Code, Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState, useEffect } from "react";

interface HeaderProps {
  currentModel?: string;
  onOpenModelSelector?: () => void;
}

export default function Header({ currentModel, onOpenModelSelector }: HeaderProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light");
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-6">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate rounded-lg px-2 py-1 -ml-2" data-testid="link-home">
              <Bot className="h-6 w-6 text-primary" />
              <span className="font-semibold text-lg">ChatAI</span>
            </a>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {currentModel && onOpenModelSelector && (
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenModelSelector}
              className="hidden md:flex"
              data-testid="button-select-model"
            >
              <Bot className="h-4 w-4 mr-2" />
              {currentModel}
            </Button>
          )}
          
          <Link href="/api-docs">
            <a>
              <Button variant="ghost" size="icon" data-testid="link-api-docs">
                <Code className="h-5 w-5" />
              </Button>
            </a>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
          >
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" data-testid="button-menu">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {onOpenModelSelector && (
                <DropdownMenuItem onClick={onOpenModelSelector}>
                  <Bot className="h-4 w-4 mr-2" />
                  Changer de modèle
                </DropdownMenuItem>
              )}
              <DropdownMenuItem asChild>
                <Link href="/api-docs">
                  <a className="flex items-center">
                    <Code className="h-4 w-4 mr-2" />
                    Documentation API
                  </a>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
