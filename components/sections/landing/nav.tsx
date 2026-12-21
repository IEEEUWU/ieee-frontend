"use client";

import Image from "next/image";
import Link from "next/link";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { NAV_LINKS } from "./data";

function Brand() {
  return (
    <Link href="/" className="branch-brand">
      <Image
        src="/brand/uwu-sb-logo.svg"
        width={248}
        height={38}
        alt="IEEE Student Branch, Uva Wellassa University home"
        priority
      />
    </Link>
  );
}

export function LandingNav() {
  return (
    <>
      <header className="nav branch-header">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <nav className="wrap branch-nav" aria-label="Primary">
          <Brand />
          <div className="branch-links">
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <Link className="action join-link" href="/#join">
            Join IEEE <ArrowUpRight size={18} weight="bold" />
          </Link>
          <Dialog.Root>
            <Dialog.Trigger
              className="menu-toggle"
              aria-label="Open navigation menu"
            >
              <List size={26} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Popup className="branch-menu">
                <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                <div className="branch-nav">
                  <Dialog.Close render={<Link href="/" />} nativeButton={false}>
                    IEEE UWU
                  </Dialog.Close>
                  <Dialog.Close
                    className="menu-toggle"
                    aria-label="Close navigation menu"
                  >
                    <X size={26} />
                  </Dialog.Close>
                </div>
                {[...NAV_LINKS, { href: "/#join", label: "Join IEEE" }].map(
                  ({ href, label }) => (
                    <Dialog.Close
                      key={href}
                      render={<Link href={href} />}
                      nativeButton={false}
                    >
                      {label}
                      <ArrowUpRight />
                    </Dialog.Close>
                  ),
                )}
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </nav>
      </header>
      <span id="content" tabIndex={-1} />
    </>
  );
}
