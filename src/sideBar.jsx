import React, { useState } from 'react';
import "bootstrap/dist/css/bootstrap.min.css";

function SidebarLayout(){
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  return (
    <div className="flex">
      {/* Mobile menu button */}
      <button
        data-drawer-target="cta-button-sidebar"
        data-drawer-toggle="cta-button-sidebar"
        aria-controls="cta-button-sidebar"
        type="button"
        className="text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base ms-3 mt-3 text-sm p-2 focus:outline-none inline-flex sm:hidden"
      >
        <span className="sr-only">Open sidebar</span>
        <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h10" />
        </svg>
      </button>

      {/* Sidebar */}
      <aside
        id="cta-button-sidebar"
        className="fixed top-15 left-0 bottom-0 z-40 w-70 h-auto transition-transform -translate-x-full sm:translate-x-0"
        aria-label="Sidebar"
      >
        <div className="h-full px-3 py-4 overflow-y-auto bg-neutral-primary-soft border-e border-default">
          <ul className="space-y-2 font-medium">
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6.025A7.5 7.5 0 1 0 17.975 14H10V6.025Z" />
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.5 3c-.169 0-.334.014-.5.025V11h7.975c.011-.166.025-.331.025-.5A7.5 7.5 0 0 0 13.5 3Z" />
                </svg>
                <span className="ms-3">Dashboard</span>
              </a>
            </li>
            <li>
              <button
                type="button"
                className="flex items-center w-full justify-between px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                <div className="flex items-center">
                  <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312" />
                  </svg>
                  <span className="flex-1 ms-3 text-left rtl:text-right whitespace-nowrap">E-commerce</span>
                </div>
                <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" />
                </svg>
              </button>
              {isDropdownOpen && (
                <ul id="dropdown-example" className="py-2 space-y-2">
                  <li>
                    <a href="#" className="pl-10 flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">Products</a>
                  </li>
                  <li>
                    <a href="#" className="pl-10 flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">Billing</a>
                  </li>
                  <li>
                    <a href="#" className="pl-10 flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">Invoice</a>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v14M9 5v14M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Kanban</span>
                <span className="bg-neutral-secondary-medium border border-default-medium text-heading text-xs font-medium px-1.5 py-0.5 rounded-sm">Pro</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 13h3.439a.991.991 0 0 1 .908.6 3.978 3.978 0 0 0 7.306 0 .99.99 0 0 1 .908-.6H20M4 13v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6M4 13l2-9h12l2 9M9 7h6m-7 3h8" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Inbox</span>
                <span className="inline-flex items-center justify-center w-4.5 h-4.5 ms-2 text-xs font-medium text-fg-danger-strong bg-danger-soft border border-danger-subtle rounded-full">2</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M16 19h4a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-2m-2.236-4a3 3 0 1 0 0-4M3 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Users</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Products</span>
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12H4m12 0-4 4m4-4-4-4m3-4h2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-2" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Sign In</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Documentation</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">About us</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">tools</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">API typefish.com</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">API typefish/python</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">API typefish/node</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">ISO</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">torrents</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">.exe</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Scapy</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">tcl</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">socketservers</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">tkinter</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <span className="flex-1 ms-3 whitespace-nowrap">CLI</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Python</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 10V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v4m3-2 .917 11.923A1 1 0 0 1 17.92 21H6.08a1 1 0 0 1-.997-1.077L6 8h12Z" />
                </svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Nodejs</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
                <svg width="25" height="25" viewBox="0 0 16.933 16.933" xmlns="http://www.w3.org/2000/svg"><g stroke-width=".185"><path d="M15.093 5.809c-.31-.748-.941-1.555-1.435-1.81a7.431 7.431 0 0 1 .724 2.17l.002.013c-.809-2.016-2.18-2.83-3.3-4.6a8.66 8.66 0 0 1-.169-.273 2.248 2.248 0 0 1-.079-.148 1.302 1.302 0 0 1-.106-.283.018.018 0 0 0-.017-.019.025.025 0 0 0-.013 0l-.004.002-.005.003.003-.006c-1.796 1.052-2.406 3-2.462 3.974a3.578 3.578 0 0 0-1.969.758 2.138 2.138 0 0 0-.184-.14 3.316 3.316 0 0 1-.02-1.748 5.298 5.298 0 0 0-1.722 1.33h-.003c-.284-.358-.264-1.543-.248-1.79a1.278 1.278 0 0 0-.238.127 5.209 5.209 0 0 0-.7.599 6.246 6.246 0 0 0-.668.802 6.04 6.04 0 0 0-.96 2.167l-.01.047c-.013.063-.061.378-.07.447l-.001.016a6.817 6.817 0 0 0-.116.986v.036a7.153 7.153 0 0 0 14.2 1.21c.013-.092.022-.184.033-.277a7.356 7.356 0 0 0-.464-3.593zm-8.244 5.599c.034.016.065.033.1.049l.004.003-.104-.052zm7.535-5.224v-.008l.002.008z" fill="#209af9"/><path d="m11.618 6.646.044.032a3.894 3.894 0 0 0-.664-.866C8.775 3.589 10.415.99 10.692.859l.003-.004C8.898 1.906 8.289 3.854 8.233 4.828c.083-.006.166-.013.251-.013a3.61 3.61 0 0 1 3.134 1.83z" fill="#3bbfff"/><path d="M8.488 7.09c-.012.178-.64.792-.86.792-2.034 0-2.364 1.23-2.364 1.23.09 1.036.812 1.89 1.685 2.34.04.021.08.04.12.058q.105.047.21.086a3.18 3.18 0 0 0 .93.18c3.566.167 4.256-4.263 1.684-5.549a2.47 2.47 0 0 1 1.724.42 3.61 3.61 0 0 0-3.134-1.831c-.084 0-.168.007-.25.013a3.578 3.578 0 0 0-1.97.758c.11.093.233.216.492.472.485.478 1.73.973 1.733 1.031z" fill="#2a55c4"/><path d="M5.93 5.347c.058.037.106.07.148.098a3.316 3.316 0 0 1-.02-1.748 5.298 5.298 0 0 0-1.722 1.33c.035 0 1.073-.02 1.594.32z" fill="#1d97f8"/><path d="M1.388 8.633c.552 3.261 3.508 5.752 6.864 5.847 3.106.088 5.09-1.715 5.91-3.474a6.478 6.478 0 0 0 .223-4.828v-.014l.001.012c.254 1.657-.589 3.262-1.906 4.347l-.004.01c-2.567 2.09-5.023 1.26-5.52.922l-.104-.052c-1.497-.715-2.115-2.078-1.983-3.248A1.837 1.837 0 0 1 3.175 7.09a2.698 2.698 0 0 1 2.63-.106 3.562 3.562 0 0 0 2.685.106c-.003-.059-1.247-.554-1.733-1.032-.259-.256-.382-.379-.491-.471a2.138 2.138 0 0 0-.185-.14l-.147-.098c-.522-.34-1.56-.32-1.594-.32h-.003c-.284-.359-.264-1.544-.248-1.791a1.278 1.278 0 0 0-.238.127 5.209 5.209 0 0 0-.7.599 6.246 6.246 0 0 0-.67.8 6.04 6.04 0 0 0-.96 2.167c-.004.015-.258 1.126-.133 1.702z" fill="#3bbfff"/><path d="M10.998 5.818a3.894 3.894 0 0 1 .664.867c.04.03.076.06.108.088 1.621 1.495.772 3.608.708 3.758 1.318-1.085 2.16-2.69 1.906-4.347-.809-2.017-2.18-2.83-3.3-4.6a8.66 8.66 0 0 1-.169-.274 2.248 2.248 0 0 1-.078-.148A1.302 1.302 0 0 1 10.73.88a.018.018 0 0 0-.016-.018.025.025 0 0 0-.014 0l-.003.001-.005.003c-.277.131-1.917 2.729.306 4.952z" fill="#097cf4"/><path d="M11.768 6.768a1.499 1.499 0 0 0-.107-.088l-.045-.033a2.47 2.47 0 0 0-1.724-.419c2.572 1.287 1.882 5.716-1.683 5.549a3.18 3.18 0 0 1-.93-.18q-.106-.039-.21-.086c-.041-.018-.082-.036-.122-.057l.005.003c.498.34 2.953 1.169 5.52-.922l.005-.01c.064-.15.913-2.263-.709-3.757z" fill="#1d97f8"/><path d="M5.264 9.112s.33-1.23 2.364-1.23c.22 0 .849-.614.86-.792a3.562 3.562 0 0 1-2.685-.105 2.698 2.698 0 0 0-2.63.105 1.837 1.837 0 0 0 1.694 1.066c-.132 1.17.486 2.533 1.983 3.248.033.016.064.033.099.049-.874-.451-1.595-1.305-1.685-2.34z" fill="#1d97f8"/></g></svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Navegadores</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
               <svg width="25" height="25" viewBox="0 0 16.933 16.933" xmlns="http://www.w3.org/2000/svg"><path d="M8.38 1.323a7.144 7.144 0 1 1 0 14.287 7.144 7.144 0 0 1 0-14.287z" fill="#f16f41" stroke-width=".927"/><path d="M8.468 3.704a4.762 4.762 0 1 0 0 9.525 4.762 4.762 0 0 0 0-9.525zm1.697 1.327a.634.634 0 0 1 .473.949.636.636 0 1 1-.473-.949zm-1.698.673c.256 0 .504.035.739.1a.892.892 0 0 0 1.196.693c.47.463.776 1.091.82 1.792l-.905.013a1.857 1.857 0 0 0-2.632-1.519l-.442-.793a2.753 2.753 0 0 1 1.225-.286zm-1.532.464.465.78a1.855 1.855 0 0 0 0 3.038l-.465.778A2.765 2.765 0 0 1 5.794 9.16a.89.89 0 0 0 0-1.385 2.767 2.767 0 0 1 1.14-1.606zM5.229 7.83a.636.636 0 1 1 0 1.273.636.636 0 0 1 0-1.272zm5.088.8.906.015a2.754 2.754 0 0 1-.821 1.79.889.889 0 0 0-1.196.693 2.76 2.76 0 0 1-1.963-.185l.442-.792a1.856 1.856 0 0 0 2.632-1.52zm-.31 2.01a.637.637 0 1 1 .156 1.264.637.637 0 0 1-.155-1.265z" fill="#fff"/></svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Unix/Linux</span>
              </a>
            </li>
             <li>
              <a href="#" className="flex items-center px-2 py-1.5 text-body rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
              <svg width="25" height="25" version="1.1" viewBox="0 0 16.9 16.9" xmlns="http://www.w3.org/2000/svg">
 <rect  width="25" height="25"  fill="#1c90ed" fill-rule="evenodd" stroke-width=".24971"/>
 <g fill="#fff" stroke-width=".26412">
  <path d="m7.2008 12.674c-0.6176-0.039659-1.0344-0.10837-1.4413-0.23757-0.58263-0.18503-0.95702-0.43733-1.291-0.86998-0.4134-0.53557-0.6832-1.4473-0.75098-2.3022-0.023786-0.30112-0.026169-0.47835-0.0076647-0.54988 0.029392-0.11208 0.096453-0.18958 0.20612-0.23817 0.049376-0.021869 0.056196-0.021924 3.7342-0.022159 2.4173-1.556e-4 3.7241-0.00404 3.7992-0.01123 0.12648-0.012168 0.32454-0.046082 0.41872-0.071728 0.13134-0.035763 0.28756-0.096729 0.28756-0.11222 0-0.00398-0.02458-0.05293-0.05469-0.10876-0.11628-0.2158-0.16869-0.30082-0.16806-0.56382 0-0.29018 0.0682-0.55596 0.21416-0.84287 0.06013-0.11821 0.20657-0.34038 0.22436-0.34039 0.01744-5e-6 0.19682 0.10751 0.27944 0.16742 0.33136 0.2403 0.58953 0.68593 0.65556 1.0502 0.01374 0.076433 0.01507 0.078632 0.04285 0.073089 0.16338-0.032691 0.55207-0.042417 0.72536-0.018155 0.27448 0.03843 0.47898 0.11332 0.64427 0.23591 0.04412 0.032713 0.0802 0.062973 0.0802 0.067244 0 0.026031-0.06209 0.17823-0.10565 0.2589-0.06949 0.12877-0.14448 0.2257-0.26433 0.34158-0.30588 0.29583-0.74281 0.4582-1.2353 0.45907l-0.10655 1.883e-4 -0.02537 0.062134c-0.48024 1.176-1.0869 1.9488-1.9128 2.5457-0.83067 0.60028-1.8929 0.94871-3.119 1.0231-0.13967 0.0085-0.71905 0.01167-0.82951 0.0046z"/>
  <rect x="4.7541" y="7.1311" width="1.0565" height="1.0565" ry=".21129"/>
  <rect x="6.0747" y="7.1311" width="1.0565" height="1.0565" ry=".21129"/>
  <rect x="7.3953" y="7.1311" width="1.0565" height="1.0565" ry=".21129"/>
  <rect x="8.7158" y="7.1311" width="1.0565" height="1.0565" ry=".21129"/>
  <rect x="10.036" y="7.1311" width="1.0565" height="1.0565" ry=".21129"/>
  <rect x="6.0747" y="5.8106" width="1.0565" height="1.0565" ry=".21129"/>
  <rect x="7.3953" y="5.8106" width="1.0565" height="1.0565" ry=".21129"/>
  <rect x="8.7158" y="5.8106" width="1.0565" height="1.0565" ry=".21129"/>
  <rect x="8.7158" y="4.49" width="1.0565" height="1.0565" ry=".21129"/>
 </g>
</svg>
                <span className="flex-1 ms-3 whitespace-nowrap">Docker</span>
              </a>
            </li>
          </ul>
          {showAlert && (
            <div id="alert-additional-content-1" className="p-4 mb-4 text-sm text-fg-brand-strong rounded-base bg-brand-softer border border-brand-subtle mt-4" role="alert">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <svg className="w-4 h-4 shrink-0 me-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                  <span className="sr-only">Info</span>
                  <h3 className="font-medium">Beta version</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAlert(false)}
                  aria-label="Close"
                  className="ms-auto -mx-1.5 -my-1.5 rounded focus:ring-2 focus:ring-brand-medium hover:bg-brand-soft inline-flex items-center justify-center h-8 w-8"
                >
                  <span className="sr-only">Close</span>
                  <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 17.94 6M18 18 6.06 6" />
                  </svg>
                </button>
              </div>
              <div className="mt-2 mb-5 text-body height-auto">
                Echa un vistazo a la beta de nuestra nueva interfaz de usuario. sobre la que estaremos construyendo las futuras funcionalidades.
                de typefish.com!
              </div>
              <button type="button" className="inline-flex items-center text-white bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-xs px-3 py-1.5 focus:outline-none">
                Turn off now
              </button>
            </div>
          )}
        </div>
      </aside>
    </div>
)
}

export default SidebarLayout;
