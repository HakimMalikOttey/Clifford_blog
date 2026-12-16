import React from "react";
import styles from "./pageNumber.module.css";
import { Icon } from "@iconify/react";
export const PageNumber = () => {
  return (
    <div className={styles.pageNavigation}>
      <div className={styles.pageButtondeactivated}>
        <Icon icon="lucide:arrow-left" className={styles.searchIcon}></Icon>
        <p>Prev</p>
      </div>
      <div className={styles.pageButton}>
        <p>1</p>
      </div>
      <div className={styles.pageButtonalt}>
        <p>2</p>
      </div>
      <div className={styles.pageButtonalt}>
        <p>Next</p>
        <Icon icon="lucide:arrow-right" className={styles.searchIcon}></Icon>
      </div>
    </div>
  );
};
