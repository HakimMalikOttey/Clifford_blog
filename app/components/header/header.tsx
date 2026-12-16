"use client";
import { Icon } from "@iconify/react";
import { Divider } from "../divider/divider";
import styles from "./header.module.css";
export default function Header() {
  return (
    <div>
      <div className={styles.header}>
        <div className={styles.inline}>
          <div className={styles.icon}>
            <img src="/cliff.PNG"></img>
          </div>
          <h1 className={styles.blogName}>PIGSTY</h1>
        </div>
        <div className={styles.inline}>
          <Icon icon="lucide:mail" className={styles.mailIcon}></Icon>
          <p className={styles.contact}>Contact</p>
        </div>
      </div>
      <Divider />
    </div>
  );
}
