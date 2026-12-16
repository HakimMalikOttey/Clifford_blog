import React from "react";
import styles from "./postcard.module.css";
import { Icon } from "@iconify/react";
export default function PostCard() {
  return (
    <div className={styles.postPreview}>
      <div className={styles.content}>
        <div className={styles.postID}>
          <p>#1</p>
        </div>
        <div className={styles.postTitle}>
          <p>[Post Title]</p>
        </div>
        <div className={styles.postLikes}>
          <Icon icon="lucide:heart" className={styles.searchIcon}></Icon>
          <p>25</p>
        </div>
      </div>
    </div>
  );
}
