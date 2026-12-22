
import React from "react";
import {
  House,
  User,
  Code,
  FolderKanban,
  Award,
  BriefcaseBusiness,
  Mail
} from "lucide-react";

function Navbar({ active }) {

  const navItems = [
    { name: "Home", id: "home", icon: House },
    { name: "About", id: "about", icon: User },
    { name: "Skills", id: "skills", icon: Code },
    { name: "Projects", id: "projects", icon: FolderKanban },
    { name: "Certifications", id: "certifications", icon: Award },
    { name: "Internships", id: "internships", icon: BriefcaseBusiness },
    { name: "Contact", id: "contact", icon: Mail }
  ];

  return (
    <nav className="bottom-navbar">

      {navItems.map((item) => {

        const Icon = item.icon;

        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={active === item.id ? "active" : ""}
          >

            <Icon size={16} />

            <span>{item.name}</span>

          </a>
        );

      })}

    </nav>
  );
}

export default Navbar;
