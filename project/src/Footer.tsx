import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail } from 'lucide-react';

function Footer() {
  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: "#", label: "Facebook" },
    { icon: <Twitter className="w-5 h-5" />, href: "#", label: "Twitter" },
    { icon: <Instagram className="w-5 h-5" />, href: "#", label: "Instagram" },
    { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn" },
    { icon: <Youtube className="w-5 h-5" />, href: "#", label: "YouTube" },
    { icon: <Mail className="w-5 h-5" />, href: "#", label: "Email" }
  ];

  return (
    <footer className="bg-gradient-to-r from-primary-blue via-primary-purple to-primary-lavender text-white py-8 px-4 sm:px-6 lg:px-8 mt-auto bg-glass-light backdrop-blur-xs">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Logo and Description */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
              <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-lg">🎤</span>
              </div>
              <span className="text-xl font-bold">VocalPath</span>
            </div>
            <p className="text-white/90 text-sm max-w-md">
              Making speech practice fun and effective for kids everywhere. 
              Join thousands of families transforming communication skills.
            </p>
          </div>

          {/* Social Media Icons */}
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex justify-center space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300 transform"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-white/80 text-sm">
              © 2025 VocalPath
            </p>
            <p className="text-white/80 text-sm">
              All rights reserved
            </p>
            <p className="text-white/60 text-xs mt-2">
              Made with ❤️ for kids everywhere
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
