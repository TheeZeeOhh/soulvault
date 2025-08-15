"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Shield, Heart } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white/95 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <Shield className="h-8 w-8 text-purple-600" />
              <Heart className="h-8 w-8 text-pink-500" />
            </div>
            <span className="text-xl font-bold text-slate-900">Living Justice</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">
              Features
            </Link>
            <Link href="/about" className="text-slate-600 hover:text-slate-900 transition-colors">
              About
            </Link>
            <Button asChild variant="outline">
              <Link href="/auth/signin">Admin Login</Link>
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="#features" className="block text-slate-600 hover:text-slate-900">
              Features
            </Link>
            <Link href="/about" className="block text-slate-600 hover:text-slate-900">
              About
            </Link>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/auth/signin">Admin Login</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
