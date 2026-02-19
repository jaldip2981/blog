"use client";

import Link from "next/link";
import Layout from "@/components/Layout";
import styles from "@/styles/home.module.css";
import BlogPage from "./blog/page";

export default function Home() {
  return (
    <>
      <BlogPage />
    </>
  );
}
